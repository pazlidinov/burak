import { Request, Response } from "express";
import { T } from "../libs/types/common"

const memeberController: T = {};

memeberController.goHome = (req: Request, res: Response) => {
    try {
        res.send('Home page')
    } catch (err) {
        console.log("Error goHome: ", err)
    }
};
memeberController.getLogin = (req: Request, res: Response) => {
    try {
        res.send('Login page')
    } catch (err) {
        console.log("Error getLogin: ", err)
    }
};
memeberController.getSignup = (req: Request, res: Response) => {
    try {
        res.send('Signup page')
    } catch (err) {
        console.log("Error getSignup: ", err)
    }
};

export default memeberController