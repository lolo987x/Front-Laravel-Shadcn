"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

export default function Register() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");

  const router = useRouter();

  const handleRegister = async () => {
    setMensaje("");

    try {
      const res = await fetch("http://127.0.0.1:8000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json" // 🔥 IMPORTANTE para Laravel API
        },
        body: JSON.stringify({
          nombre,
          correo,
          password,
        }),
      });

      const data = await res.json();
      console.log(data);

      // 🔥 Si Laravel devuelve error HTTP (ej: 422 validación)
      if (!res.ok) {
        setMensaje(data.message || "Error en el registro");
        return;
      }

      if (data.success) {
        setMensaje("Usuario registrado correctamente ✅");

        // limpiar inputs opcional
        setNombre("");
        setCorreo("");
        setPassword("");

        setTimeout(() => {
          router.push("/login");
        }, 1000);

      } else {
        setMensaje(data.message || "Error al registrar");
      }

    } catch (error) {
      console.log(error);
      setMensaje("Error de conexión con el servidor");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-muted">
      <Card className="w-[350px] shadow-xl">
        <CardHeader>
          <CardTitle className="text-center text-xl">
            Registro
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">

          <div>
            <Label>Nombre</Label>
            <Input
              type="text"
              placeholder="Tu nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>

          <div>
            <Label>Correo</Label>
            <Input
              type="email"
              placeholder="correo@ejemplo.com"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
            />
          </div>

          <div>
            <Label>Password</Label>
            <Input
              type="password"
              placeholder="******"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button className="w-full" onClick={handleRegister}>
            Registrarse
          </Button>

          <Button
            variant="outline"
            className="w-full"
            onClick={() => router.push("/login")}
          >
            Ya tengo cuenta
          </Button>

          {mensaje && (
            <p className="text-center text-sm text-green-600">
              {mensaje}
            </p>
          )}

        </CardContent>
      </Card>
    </div>
  );
}