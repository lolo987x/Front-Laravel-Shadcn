"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

export default function Login() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ correo, password }),
      });

      const data = await res.json();
      console.log(data);

      if (data.success) {
        setMensaje("Login exitoso ✅");

        localStorage.setItem("user", JSON.stringify(data.data));

        setTimeout(() => {
          router.push("/crud");
        }, 1000);

      } else {
        setMensaje(data.message);
      }

    } catch (error) {
      setMensaje("Error de conexion ");
      console.log(error);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-muted">
      <Card className="w-[350px] shadow-xl">
        <CardHeader>
          <CardTitle className="text-center text-xl">
            Iniciar sesión
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <div>
            <Label>Correo</Label>
            <Input
              type="email"
              placeholder="correo@ejemplo.com"
              onChange={(e) => setCorreo(e.target.value)}
            />
          </div>

          <div>
            <Label>Password</Label>
            <Input
              type="password"
              placeholder="******"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button className="w-full" onClick={handleLogin}>
            Iniciar sesión
          </Button>

          <Button 
            variant="outline" 
            className="w-full"
            onClick={() => router.push("/register")}
            >
            Ir a registro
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