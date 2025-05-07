import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";
import Link from "next/link";
import { Button } from "../components/ui/button";

export default function Home() {
  return (
    <div className="container mx-auto py-10 text-2x1">
      <h1>Selecciones de tabla</h1>
      <div className="my-3">
        <Card className="w-[350px]">
          <div className="flex flex-col justify-center">
            <CardHeader>
              <CardTitle>Estudiantes</CardTitle>
            </CardHeader>
            <CardContent className="">
              <Link href={"/estudiantes"}>
                <Button>ver tabla</Button>
              </Link>
            </CardContent>
          </div>
        </Card>
      </div>
    </div>
  );
}
