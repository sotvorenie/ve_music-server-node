import {db} from "@/db.js";
import type {SearchType} from "@/generated/prisma/enums.js";

export const getUserSearchHistory = async (
    currentUserId: number,
    type: SearchType,
) => {
   return db.search.findMany({
        where: {
            userId: currentUserId,
            type,
        },
        select: {
            id: true,
            search: true,
        },
    })
}

export const setToUserSearchHistory = async (
    currentUserId: number,
    search: string,
    type: SearchType,
) => {
    const searchList = await db.search.findMany({
        where: {
            userId: currentUserId,
            type,
        },
        orderBy: {
            createdAt: 'asc'
        },
        select: {
            id: true,
            search: true,
        }
    })

    const isDuplicate = searchList.some(s => s.search === search)
    if (isDuplicate) return

    const newSearch = await db.search.create({
        data: {
            search,
            userId: currentUserId,
            type,
        },
        select: {
            id: true,
            search: true,
        },
    })

    if (searchList?.length > 5 && searchList[0]?.id) {
        const oldestSearchId = searchList[0].id
        await db.search.delete({
            where: {
                id: oldestSearchId,
            }
        })
    }

    return newSearch
}