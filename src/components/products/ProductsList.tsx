import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import DataTableExtensions from "react-data-table-component-extensions";
import "react-data-table-component-extensions/dist/index.css";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";

import Badge from "../ui/badge/Badge";
import defaultImage from "../../assets/images/default.png";
import {
  fetchProductList,
  deleteProduct,
  updateProductStatus,
} from "../api/user.api";

/* ---------------- TYPES ---------------- */
interface Product {
  _id: string;
  name: string;
  productType: string;
  price: number;
  quantity: number;
  quantityType: string;
  isActive: boolean;
  images: string[];
}

export default function ProductTable() {
  const navigate = useNavigate();

  const [data, setData] = useState<Product[]>([]);
  const [imageBase, setImageBase] = useState("");
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [search, setSearch] = useState("");

  /* ---------------- LOAD PRODUCTS ---------------- */
  const loadProducts = async () => {
    setLoading(true);
    try {
      const response = await fetchProductList({
        search,
        pageNumber: page,
        perpage: perPage,
      });

      if (response?.statusCode === 1) {
        setData(response.result.productList);
        setImageBase(response.result.imageBase);
      }
    } catch (error) {
      console.error("Fetch product error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [page, perPage, search]);

  /* ---------------- DELETE PRODUCT (SWAL) ---------------- */
const handleDelete = async (id: string) => {
  const result = await Swal.fire({
    title: "Are you sure?",
    text: "This product will be deleted permanently!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    confirmButtonText: "Delete",
    cancelButtonText: "Cancel",
    backdrop: true,
    allowOutsideClick: false,
    allowEscapeKey: false,
    focusConfirm: false,
    customClass: {
      popup: "rounded-xl shadow-xl",
    },
  });

  if (!result.isConfirmed) return;

  try {
    const response = await deleteProduct({ id });

    if (response.statusCode === 1) {
      Swal.fire({
        icon: "success",
        title: "Deleted",
        text: "Product deleted successfully",
        timer: 1200,
        showConfirmButton: false,
      });
      loadProducts();
    } else {
      Swal.fire("Error", response.message || "Delete failed", "error");
    }
  } catch (error) {
    Swal.fire("Error", "Something went wrong", "error");
  }
};


  /* ---------------- UPDATE STATUS ---------------- */
  const handleStatusToggle = async (id: string, currentStatus: boolean) => {
    const result = await Swal.fire({
      title: "Change Status?",
      text: `Do you want to ${
        currentStatus ? "deactivate" : "activate"
      } this product?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes",
    });

    if (!result.isConfirmed) return;

    const response = await updateProductStatus({ id });

    if (response.statusCode === 1) {
      Swal.fire({
        icon: "success",
        title: "Updated",
        text: "Status updated successfully",
        timer: 1000,
        showConfirmButton: false,
      });
      loadProducts();
    }
  };

  /* ---------------- TABLE COLUMNS ---------------- */
  const columns = [
    {
      name: "Image",
      center: true,
      cell: (row: Product) => {
        const img =
          row.images?.length > 0
            ? `${imageBase}${row.images[0]}`
            : defaultImage;

        return (
          <img
            src={img}
            alt={row.name}
            className="mx-auto h-8 w-8 rounded object-cover"
          />
        );
      },
    },
    {
      name: "Name",
      selector: (row: Product) => row.name,
      sortable: true,
      center: true,
    },
    {
      name: "Type",
      selector: (row: Product) => row.productType,
      center: true,
    },
    {
      name: "Price",
      selector: (row: Product) => `₹${row.price}`,
      center: true,
    },
    {
      name: "Quantity",
      selector: (row: Product) =>
        `${row.quantity} ${row.quantityType}`,
      center: true,
    },
    {
      name: "Status",
      center: true,
      cell: (row: Product) => (
        <button
          onClick={() => handleStatusToggle(row._id, row.isActive)}
          title="Change Status"
        >
          <Badge size="sm" color={row.isActive ? "success" : "error"}>
            {row.isActive ? "Active" : "Inactive"}
          </Badge>
        </button>
      ),
    },
    {
      name: "View",
      center: true,
      cell: (row: Product) => (
        <button
          onClick={() => navigate(`/products/${row._id}`)}
          className="rounded-md bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-700"
        >
          View
        </button>
      ),
      ignoreRowClick: true,
      button: true,
    },
   {
  name: "Action",
  center: true,
  width: "120px",
  cell: (row: Product) => (
    <div className="flex justify-center">
      <button
        type="button"
        onClick={() => handleDelete(row._id)}
        className="flex h-12 w-12 items-center justify-center rounded-full hover:bg-red-100"
        title="Delete Product"
      >
        <i
          className="zmdi zmdi-delete text-red-600"
          style={{ fontSize: "24px" }}
        />
      </button>
    </div>
  ),
  ignoreRowClick: true, 
  button: true,         
}

  ];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      {/* HEADER */}
      <div className="mb-4 flex items-center justify-between">
        <button
          onClick={() => navigate("/add-products")}
          className="rounded-md bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600"
        >
          + Add Product
        </button>

        {/* <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="w-64 rounded border px-3 py-2 text-sm"
        /> */}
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
