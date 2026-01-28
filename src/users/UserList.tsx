import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import DataTableExtensions from "react-data-table-component-extensions";
import "react-data-table-component-extensions/dist/index.css";

import { fetchUserData } from "../components/api/user.api";
import Badge from "../components/ui/badge/Badge";
import defaultUserImage from "../assets/images/default.png"
/* ---------------- TYPES ---------------- */
interface User {
  _id: string;
  userName: string;
  role: string;
  isActive: boolean;
  image?: string;
}

export default function UserList() {
  const [data, setData] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  /* ---------------- FETCH API ---------------- */
  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetchUserData();

        if (response?.statusCode === 1) {
          // convert object → array
          const usersArray = Array.isArray(response.result)
            ? response.result
            : [response.result];

          setData(usersArray);
        }
      } catch (error) {
        console.error("Fetch user error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  /* ---------------- TABLE COLUMNS ---------------- */
  const columns = [
    {
      name: "Image",
      // width: "25%",
      center: true,
      cell: (row: User) => (
        <img
           src={row.image && row.image.trim() !== "" 
        ? row.image 
        : defaultUserImage
      }
          alt={row.userName}
          className="w-8 h-8 rounded-full mx-auto"
        />
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
    {
      name: "Username",
      width: "25%",
      selector: (row: User) => row.userName,
      sortable: true,
      center: true,
    },
    {
      name: "Role",
      width: "25%",
      selector: (row: User) => row.role,
      sortable: true,
      center: true,
    },
    {
      name: "Status",
      width: "25%",
      selector: (row: User) => (row.isActive ? "Active" : "Inactive"),
      sortable: true,
      center: true,
      cell: (row: User) => (
        <Badge size="sm" color={row.isActive ? "success" : "error"}>
          {row.isActive ? "Active" : "Inactive"}
        </Badge>
      ),
    },
  ];



  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-white/[0.05] dark:bg-white/[0.03]">
      <DataTableExtensions columns={columns} data={data}>
        <DataTable
          columns={columns}
          data={data}
          progressPending={loading}
          pagination
          highlightOnHover
          responsive
          striped
          noHeader
        />
      </DataTableExtensions>

    </div>
  );
}
