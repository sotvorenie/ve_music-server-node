import {db} from "@/db.js";

export const getArtistsHints = async (
    name: string,
) => {
    const data = await db.music.findMany({
        where: {
            name: {
                contains: name,
                mode: 'insensitive' as const,
            },
        },
        select: {
            name: true,
        },
        take: 6,
    })

    return data.flatMap(r => r.name)
}