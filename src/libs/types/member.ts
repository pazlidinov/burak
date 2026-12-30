import { ObjectId } from "mongoose"
import { MemberStatus, MemberType } from "../enums/member.enum";

export interface Member {
    _id: ObjectId;
    memberType: MemberType;
    memberStatus: MemberStatus;
    memberNick: string;
    memberPhone: string;
    memberPasword?: string;
    memberAdress?: string;
    memberDesc?: string;
    memberImage?: string;
    memberPaints?: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface MemberInput {
    memberType?: MemberType;
    memberStatus?: MemberStatus;
    memberNick: string;
    memberPhone: string;
    memberPassword: string;
    memberAdress?: string;
    memberDesc?: string;
    memberImage?: string;
    memberPaints?: string
}

export interface LoginInput {
    memberNick: string;
    memberPassword: string;
}