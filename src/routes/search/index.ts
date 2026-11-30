import { Router, type Request, type Response } from 'express';

import {adminSearchRouter} from "@routes/search/admin.js";
import {
    getUserSearchHistory,
    setToUserSearchHistory
} from "@routes/search/services/helpers.js";
import {getArtistsHints, getTracksHints} from "@routes/search/services/index.js";
import {searchSchema, typeSchema} from "@routes/search/schemas.js";

import {asyncHandler} from "@utils/asyncHandler.js";
import {getUser} from "@utils/auth.js";

import {deleteFromDB} from "@services/deleteFromDB.js";
import {modelMap} from "@services/modelMap.js";

import {idSchema} from "@schemas/idSchema.js";
import {nameSchema} from "@schemas/nameSchema.js";
import {genreIdAndArtistIdSchema} from "@schemas/genreIdAndArtistIdSchema.js";

import {successResponse} from "@responses/successResponse.js";

export const searchRouter = Router();

searchRouter.get('/music/hints', asyncHandler(async (req: Request, res: Response) => {
    const {name, genre_id: genreId, artist_id: artistId} =
        genreIdAndArtistIdSchema.extend(nameSchema.shape).parse(req.query)

    const music = await getTracksHints(name, genreId, artistId)

    res.json({
        data: music,
    })
}))

searchRouter.get('/artists/hints', asyncHandler(async (req: Request, res: Response) => {
    const {name} = nameSchema.parse(req.query)

    const artists = await getArtistsHints(name)

    res.json({
        data: artists,
    })
}))

searchRouter.get('/', getUser(), asyncHandler(async (req: Request, res: Response) => {
    const {type} = typeSchema.parse(req.query)
    const currentUserId = req.user!.id

    const search = await getUserSearchHistory(currentUserId, type)

    res.json({
        data: search,
    })
}))

searchRouter.post('/', getUser(), asyncHandler(async (req: Request, res: Response) => {
    const { search, type } = searchSchema.extend(typeSchema.shape).parse(req.body)
    const currentUserId = req.user!.id

    const newSearch = await setToUserSearchHistory(currentUserId, search, type)

    res.json(newSearch)
}))

searchRouter.delete('/:id', getUser(), asyncHandler(async (req: Request, res: Response) => {
    const {id} = idSchema.parse(req.params)

    await deleteFromDB(id, modelMap.search)

    return successResponse(res)
}))

searchRouter.use('/admin', adminSearchRouter)