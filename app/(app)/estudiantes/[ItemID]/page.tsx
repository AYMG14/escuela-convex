'use client';

import { useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { Id } from '@/convex/_generated/dataModel';
import { notFound } from 'next/navigation';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/app/components/ui/card';
import Link from 'next/link';

export default function EstudianteDetalle({ params }: { params: { ItemID: string } }) {
  // Convertir el ID de la URL a un ID de Convex
  const estudianteId = params.ItemID as Id<"estudiantes">;
  
  // Obtener los datos del estudiante usando la consulta de Convex
  const estudiante = useQuery(api.estudiantes.obtenerEstudiantePorId, { id: estudianteId });

  // Mostrar un mensaje de carga mientras se obtienen los datos
  if (estudiante === undefined) {
    return (
      <div className="container mx-auto py-10">
        <p className="text-center">Cargando información del estudiante...</p>
      </div>
    );
  }

  // Si no se encuentra el estudiante, mostrar una página 404
  if (estudiante === null) {
    return notFound();
  }

  return (
    <div className="container mx-auto py-10">
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-2xl font-bold">Detalle del Estudiante</h1>
        <Button asChild variant="outline">
          <Link href="/estudiantes">Volver a la lista</Link>
        </Button>
      </div>

      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>{estudiante.nombre}</CardTitle>
          <CardDescription>Información detallada del estudiante</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium">Matrícula:</p>
              <p>{estudiante.matricula}</p>
            </div>
            <div>
              <p className="text-sm font-medium">Correo electrónico:</p>
              <p>{estudiante.correo}</p>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button asChild variant="outline">
            <Link href={`/estudiantes/${estudianteId}/edit`}>Editar</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/estudiantes">Volver</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}