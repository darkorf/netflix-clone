"use client";

import { useState } from "react";
import { Upload } from "lucide-react";
import axios from "axios";

// 1. Cambiamos la importación a sonner
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { trendingMovies } from "./TrendingMovies.data";

export function TrendingMovies() {
  const [isLoading, setIsLoading] = useState(false);

  const uploadTrendingMovies = async () => {
    setIsLoading(true);
    try {
      await axios.post("/api/create-popular-movies", {
        movies: trendingMovies,
      });

      // 2. Usamos el método success de sonner
      toast.success("Películas subidas con éxito");

      setIsLoading(false);
    } catch (error) {
      console.log(error);

      // 3. Añadimos un toast de error para avisar al usuario
      toast.error("Hubo un error al subir las películas");

      setIsLoading(false);
    }
  };

  return (
    <div className="border rounded-lg border-white-400 p-6 hover:bg-slate-500 transition-all duration-300">
      <h1 className="text-xl font-bold mb-4">Subir películas populares</h1>
      <Button
        className="w-full"
        onClick={uploadTrendingMovies}
        variant="secondary"
        disabled={isLoading}
      >
        {isLoading ? "Subiendo..." : "Subir películas"}
        <Upload className="w-4 h-4 ml-2" />
      </Button>
    </div>
  );
}
