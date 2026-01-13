import { Request, Response } from 'express';
// import { getPlayerByIdService, getPlayerService } from '../services/players-service';
import * as playersService from '../services/players-service';
import { badRequest, noContent } from '../utils/http-helper';
import { StatisticsModel } from '../models/statistics-model';

export const getPlayers = async (req: Request, res: Response) =>{

    const httpResponse = await playersService.getPlayerService();
    res.status(httpResponse.statusCode).json(httpResponse.body);
}

export const getPlayerById = async (req: Request, res: Response) => {
    const id = req.params.id;
    const httpResponse = await playersService.getPlayerByIdService(Number(id));
    res.status(httpResponse.statusCode).json(httpResponse.body);

};

export const createPlayer = async (req: Request, res: Response) => {
    const data = req.body;
    const httpResponse = await playersService.createPlayerService(data);

    if(httpResponse){
        res.status(httpResponse.statusCode).json(httpResponse.body);
    }
};

export const deletePlayer = async (req: Request, res: Response) => {
    const id = req.params.id;
    const httpResponse = await playersService.deletePlayerService(Number(id));
    res.status(httpResponse.statusCode).json(httpResponse.body);
}

export const updatePlayer = async (req: Request, res: Response) => {
    const id = req.params.id;
    const data: StatisticsModel = req.body;
    const httpResponse = await playersService.updatePlayerService(Number(id), data);
    res.status(httpResponse.statusCode).json(httpResponse.body);
}
