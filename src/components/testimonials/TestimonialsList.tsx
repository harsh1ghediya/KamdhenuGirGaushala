import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import DataTableExtensions from "react-data-table-component-extensions";
import "react-data-table-component-extensions/dist/index.css";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";

import {
  fetchTestimonialsList,
  deleteTestimonial,
} from "../api/user.api";

/* ---------------- TYPES ---------------- */
interface Testimonial {
  _id: string;
  customerName: string;
  reattings: number;
  description: string;
  location: string;
}

export default function TestimonialsList() {
  const navigate = useNavigate();

  const [data, setData] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  /* ---------------- FETCH API ---------------- */
  const loadTestimonials = async () => {
    setLoading(true);
    try {
      const response = await fetchTestimonialsList({
        search,
        pageNumber: page,
        perpage: perPage,
      });

      if (response.statusCode === 1) {
        setData(response.result);
      }
    } catch (error) {
      console.error("Testimonials fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTestimonials();
  }, [page, perPage, search]);

  /* ---------------- DELETE ---------------- */
  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This testimonial will be deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Delete",
    });

    if (!result.isConfirmed) return;

    try {
      const response = await deleteTestimonial({ id });

      if (response.statusCode === 1) {
        Swal.fire("Deleted!", "Testimonial deleted successfully.", "success");
        loadTestimonials();
      }
    } catch (error) {
      Swal.fire("Error", "Failed to delete testimonial", "error");
    }
  };

  /* ---------------- TABLE COLUMNS ---------------- */
  const columns = [
    {
      name: "Customer Name",
      selector: (row: Testimonial) => row.customerName,
      center: true,
      sortable: true,
    },
    {
      name: "Rating",
      selector: (row: Testimonial) => row.reattings,
      center: true,
    },
    {
      name: "Location",
      selector: (row: Testimonial) => row.location,
      center: true,
    },
    {
      name: "Description",
      selector: (row: Testimonial) => row.description,
      grow: 2,
    },
    {
      name: "Action",
      center: true,
      width: "100px",
      cell: (row: Testimonial) => (
        <button
          onClick={() => handleDelete(row._id)}
          className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-red-100"
          title="Delete"
        >
          <i
            className="zmdi zmdi-delete text-red-600"
            style={{ fontSize: "22px" }} // force size
          />
        </button>
      ),
      ignoreRowClick: true,
      button: true,
    },
  ];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      {/* HEADER */}
      <div className="mb-4 flex items-center justify-between">
        <button
          onClick={() => navigate("/add-testimonial")}
          className="rounded-md bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600"
        >
          + Add Testimonial
        </button>

        <input
          type="text"
          placeholder="Search testimonial..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="w-64 rounded border px-3 py-2 text-sm"
        />
      </div>

      <DataTableExtensions columns={columns} data={data}>
        <DataTable
          columns={columns}
          data={data}
          progressPending={loading}
          pagination
          paginationServer
          onChangePage={(p) => setPage(p)}
          onChangeRowsPerPage={(newPerPage) => {
            setPerPage(newPerPage);
            setPage(1);
          }}
          highlightOnHover
          responsive
          striped
          noHeader
        />
      </DataTableExtensions>
    </div>
  );
}
