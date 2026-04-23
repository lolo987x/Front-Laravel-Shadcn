"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

export default function CrudPage() {
  const [users, setUsers] = useState([]);
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  const [editId, setEditId] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/users");
      const data = await res.json();

      const normalized = data.map((u) => ({
        id: u.id,
        nombre: u.nombre ?? u.name,
        correo: u.correo ?? u.email,
      }));

      setUsers(normalized);
    } catch (error) {
      console.log("Error al cargar usuarios", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const createUser = async () => {
    try {
      await fetch("http://127.0.0.1:8000/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nombre, correo, password }),
      });

      setNombre("");
      setCorreo("");
      setPassword("");
      fetchUsers();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteUser = async (id) => {
    try {
      await fetch(`http://127.0.0.1:8000/api/users/${id}`, {
        method: "DELETE",
      });

      fetchUsers();
    } catch (error) {
      console.log(error);
    }
  };

  const startEdit = (user) => {
    setEditId(user.id);
    setNombre(user.nombre);
    setCorreo(user.correo);
    setPassword("");
  };

  const updateUser = async () => {
    if (!editId) return;

    try {
      await fetch(`http://127.0.0.1:8000/api/users/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombre,
          correo,
          password,
        }),
      });

      setEditId(null);
      setNombre("");
      setCorreo("");
      setPassword("");
      fetchUsers();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-6 grid gap-6">

      <Card>
        <CardHeader>
          <CardTitle>
            {editId ? "Editar Usuario" : "Crear Usuario"}
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">

          <div>
            <Label>Nombre</Label>
            <Input
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>

          <div>
            <Label>Correo</Label>
            <Input
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
            />
          </div>

          <div>
            <Label>Password</Label>
            <Input
              type="password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {editId ? (
            <Button onClick={updateUser}>
              Actualizar
            </Button>
          ) : (
            <Button onClick={createUser}>
              Crear
            </Button>
          )}

        </CardContent>
      </Card>

      <div className="grid gap-3">
        {users.map((user) => (
          <Card key={user.id}>
            <CardContent className="flex justify-between items-center">

              <div>
                <p className="font-bold">{user.nombre}</p>
                <p className="text-sm text-gray-500">{user.correo}</p>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" onClick={() => startEdit(user)}>
                  Editar
                </Button>

                <Button variant="destructive" onClick={() => deleteUser(user.id)}>
                  Eliminar
                </Button>
              </div>

            </CardContent>
          </Card>
        ))}
      </div>

    </div>
  );
}