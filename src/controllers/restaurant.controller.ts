import { Request, Response } from "express";
import { T } from "../libs/types/common"
import MemberService from "../models/Meber.service";

const restaurantContraoller: T = {};

restaurantContraoller.goHome = (req: Request, res: Response) => {
    try {
        console.log("goHome")
        //Logic
        //Service model
        //...
        res.send('Home page')
    } catch (err) {
        console.log("Error goHome: ", err)
    }
};
restaurantContraoller.getLogin = (req: Request, res: Response) => {
    try {
        console.log("getLogin")
        res.send('Login page')
        // send, json, redirect, end render
    } catch (err) {
        console.log("Error getLogin: ", err)
    }
};
restaurantContraoller.getSignup = (req: Request, res: Response) => {
    try {
        console.log("getSignup")
        res.send('Signup page')
    } catch (err) {
        console.log("Error getSignup: ", err)
    }
};
restaurantContraoller.processLogin = (req: Request, res: Response) => {
    try {
        console.log("processLogin")
        res.send("DONE")
    } catch (err) {
        console.log("Error processLogin: ", err)
    }
};
restaurantContraoller.processSignup = (req: Request, res: Response) => {
    try {
        console.log("processSignup")
        res.send("DONE")
    } catch (err) {
        console.log("Error processSignup: ", err)
    }
};

export default restaurantContraoller