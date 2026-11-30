import {Prisma} from "@/generated/prisma/client.js";
import {db} from "@/db.js";

export const getTracksHints = async (
    name: string,
    genreId: number,
    artistId: number,
) => {
    const where = {
        name: {
            contains: name,
            mode: 'insensitive' as const,
        },
        ...(genreId >= 0 && { genreId }),
        ...(artistId >= 0 && {
            artists: {
                some: {
                    id: artistId,
                },
            },
        }),
        status: 'READY',
    } satisfies Prisma.MusicWhereInput

    const data = await db.music.findMany({
        where,
        select: {
            name: true,
        },
        take: 6,
    })

    return data.flatMap(r => r.name)
}