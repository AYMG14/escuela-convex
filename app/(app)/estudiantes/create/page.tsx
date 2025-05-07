"use client";

import { useState, useEffect } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/app/components/ui/form";
import { Alert, AlertDescription, AlertTitle } from "@/app/components/ui/alert";
import { CheckCircle, AlertCircle } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";

// Esquema de validación para el formulario
const formSchema = z.object({
  matricula: z.string().min(5, "La matrícula es requerida"),
  nombre: z.string().min(4, "El nombre es requerido"),
  correo: z.string().email("Correo electrónico inválido"),
});

type FormValues = z.infer<typeof formSchema>;

export default function CrearEstudiante() {
  const router = useRouter();
  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
    visible: boolean;
  } | null>(null);
  
  const agregarEstudiantes = useMutation(api.estudiantes.crearEstudiante);

  // Configuración del formulario con React Hook Form
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      matricula: "",
      nombre: "",
      correo: "",
    },
  });

  // Función para manejar el envío del formulario
  const onSubmit = async (data: FormValues) => {
    try {
      await agregarEstudiantes({
        matricula: data.matricula,
        nombre: data.nombre,
        correo: data.correo,
      });

      // Mostrar notificación de éxito
      setNotification({
        type: 'success',
        message: 'El estudiante ha sido agregado con éxito.',
        visible: true
      });

      // Ocultar notificación después de 3 segundos y redirigir
      setTimeout(() => {
        setNotification(null);
        router.push('/estudiantes');
      }, 3000);

      // Resetear formulario
      form.reset();
    } catch (error) {
      console.error("Error al agregar estudiante:", error);
      setNotification({
        type: 'error',
        message: 'Ocurrió un error al agregar el estudiante.',
        visible: true
      });

      // Ocultar notificación después de 3 segundos
      setTimeout(() => {
        setNotification(null);
      }, 3000);
    }
  };

  return (
    <div className="container mx-auto py-10">
      <div className="flex items-center mb-4">
        <Button variant="outline" size="sm" onClick={() => router.push('/estudiantes')} className="flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-left"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          Volver a Estudiantes
        </Button>
      </div>
      <div className="max-w-md mx-auto bg-card p-8 rounded-lg shadow-md dark:border dark:border-slate-700">
        <h1 className="text-2xl font-bold mb-6 text-foreground">Agregar Nuevo Estudiante</h1>
        
        {/* Notificación */}
        {notification && notification.visible && (
          <Alert variant={notification.type === 'success' ? 'default' : 'destructive'} className="mb-6">
            {notification.type === 'success' ? (
              <CheckCircle className="h-4 w-4" />
            ) : (
              <AlertCircle className="h-4 w-4" />
            )}
            <AlertTitle>
              {notification.type === 'success' ? 'Éxito' : 'Error'}
            </AlertTitle>
            <AlertDescription>
              {notification.message}
            </AlertDescription>
          </Alert>
        )}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="matricula"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground">Matrícula</FormLabel>
                  <FormControl>
                    <Input placeholder="Ej. A12345" className="bg-background" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="nombre"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground">Nombre completo</FormLabel>
                  <FormControl>
                    <Input placeholder="Nombre del estudiante" className="bg-background" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="correo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground">Correo electrónico</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="correo@ejemplo.com" className="bg-background" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={() => router.push('/estudiantes')} type="button">
                Cancelar
              </Button>
              <Button type="submit">Guardar</Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}