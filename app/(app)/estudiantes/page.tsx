"use client";

import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/app/components/ui/table";
import { Button } from "@/app/components/ui/button";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/app/components/ui/alert-dialog";
import { Dialog, DialogContent } from "@/app/components/ui/dialog";
import { estudiantes } from "@/convex/schema";
import { Id } from "@/convex/_generated/dataModel";
import Link from "next/link";

export default function Page() {
  const [estudianteSeleccionado, setEstudianteSeleccionado] = useState(null);
  const [mostrarDialogo, setMostrarDialogo] = useState(false);
  const listaEstudiantes = useQuery(api.estudiantes.obtenerEstudiantes);
  const eliminarEstudiante = useMutation(api.estudiantes.eliminarEstudiante);

  if (listaEstudiantes === undefined) {
    return <div className="container mx-auto py-10">Cargando estudiantes...</div>;
  }

  const handleEliminar = async (id: Id<"estudiantes">) => {
    await eliminarEstudiante({ id });
    setMostrarDialogo(false);
  };

  return (
    <div className="container mx-auto py-10">
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-2xl font-bold">Lista de Estudiantes</h1>
        <Button asChild>
          <a href="/estudiantes/create">Agregar Estudiante</a>
        </Button>
      </div>
      <Table>
        <TableCaption>Lista de estudiantes registrados</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Matrícula</TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead>Correo</TableHead>
            <TableHead>Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {listaEstudiantes.map((estudiante) => (
            <TableRow 
              key={estudiante._id} 
              className="cursor-pointer hover:bg-muted/50"
            >
              <Link href={`/estudiantes/${estudiante._id}`} className="contents" legacyBehavior>
                <a className="contents">
              <TableCell>{estudiante.matricula}</TableCell>
              <TableCell>{estudiante.nombre}</TableCell>
              <TableCell>{estudiante.correo}</TableCell>
                </a>
              </Link>
              <TableCell>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button 
                      variant="destructive" 
                      size="sm"
                      onClick={(e) => {
                        // Evitar que el clic en el botón propague al TableRow
                        e.stopPropagation();
                      }}
                    >
                      Eliminar
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Esta acción no se puede deshacer. Se eliminará permanentemente el estudiante de la base de datos.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancelar</AlertDialogCancel>
                      <AlertDialogAction 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEliminar(estudiante._id);
                        }}
                      >
                        Eliminar
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
