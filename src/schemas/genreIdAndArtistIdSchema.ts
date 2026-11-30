import {z} from "zod";

export const genreIdAndArtistIdSchema = z.object({
    genre_id: z.string().optional().transform(Number),
    artist_id: z.string().optional().transform(Number),
})