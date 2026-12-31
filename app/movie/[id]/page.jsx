import { notFound } from "next/navigation";
import { movies } from "@/lib/movies";
import { MovieDetailClient } from "./client";
export async function generateMetadata({ params }) {
    const { id } = await params;
    const movie = movies.find((m) => m.id === id);
    if (!movie) {
        return {
            title: "Movie Not Found - MovieHub"
        };
    }
    return {
        title: `${movie.title} - MovieHub`,
        description: movie.epilogue,
        keywords: movie.keywords,
    };
}
export function generateStaticParams() {
    return movies.map((movie) => ({
        id: movie.id,
    }));
}
export default async function MoviePage({ params }) {
    const { id } = await params;
    const movie = movies.find((m) => m.id === id);
    if (!movie) {
        notFound();
    }
    return <MovieDetailClient movie={movie}/>;
}
