import { Router, type Request, type Response } from 'express';

import {adminMusicRouter} from "@routes/music/admin.js";
import {getRandomMusicSchema, genreIdAndArtistIdSchema, setViewSchema} from "@routes/music/schemas.js";
import {getRandomIds, getTrack, getTracks, getTracksHints} from "@routes/music/services/index.js";

import {asyncHandler} from "@utils/asyncHandler.js";
import {getUser} from "@utils/auth.js";

import {pageLimitSchema} from "@schemas/pageLimitSchema.js";
import {idSchema} from "@schemas/idSchema.js";
import {isAdminSchema} from "@schemas/isAdminSchema.js";
import {nameOptionalSchema, nameSchema} from "@schemas/nameSchema.js";

export const musicRouter = Router();

musicRouter.get('/', asyncHandler(async (req: Request, res: Response) => {
    const {page, limit, name, genre_id: genreId, artist_id: artistId, is_admin: isAdmin} =
        genreIdAndArtistIdSchema.extend(nameOptionalSchema.shape).extend(pageLimitSchema.shape).extend(isAdminSchema.shape).parse(req.query)

    const {music, total, skip} = await getTracks(
        genreId,
        artistId,
        page,
        limit,
        name,
        isAdmin,
    )

    res.json({
        data: music,
        meta: {
            page,
            limit,
            total,
            hasMore: (skip + limit) < total,
        },
    })
}))

musicRouter.get('/hints', asyncHandler(async (req: Request, res: Response) => {
    const {name, genre_id: genreId, artist_id: artistId} =
        genreIdAndArtistIdSchema.extend(nameSchema.shape).parse(req.query)

    const music = await getTracksHints(name, genreId, artistId)

    res.json({
        data: music,
    })
}))

musicRouter.get('/random', getUser(false), asyncHandler(async (req: Request, res: Response) => {
    const {
        name,
        seed,
        genre_id: genreId,
        artist_id: artistId,
        exclude_id: excludeId,
        page,
        limit,
    } = getRandomMusicSchema.parse(req.query)

    const {ids, hasMore} = await getRandomIds(
        genreId,
        artistId,
        excludeId,
        seed,
        name,
        page,
        limit,
    )

    res.json({
        data: ids,
        meta: {
            page,
            limit,
            hasMore,
        },
    })
}))

musicRouter.get('/:id', getUser(false), asyncHandler(async (req: Request, res: Response) => {
    const {id} = idSchema.parse(req.params)
    const {is_admin: isAdmin, set_view: setView} = isAdminSchema.extend(setViewSchema.shape).parse(req.query)
    const currentUserId = req.user?.id

    const music = await getTrack(id, isAdmin, currentUserId, setView)

    res.json(music)
}))

musicRouter.use('/admin', adminMusicRouter)