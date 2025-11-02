import { PrismaClient } from "@prisma/client";
import * as argon2 from "argon2";

const prisma = new PrismaClient();

interface AddressInput {
  post?: string;
  village?: string;
  upazila?: string;
  district?: string;
  division?: string;
  country?: string;
}

interface UserInfoInput {
  name: string;
  fatherName: string;
  motherName: string;
  phone?: string;
  secondaryPhone?: string;
  role: string;
  dob?: string;
  gender?: string;
  nationality?: string;
  nidNumber?: string;
  passportNumber?: string;
  profilePictureUrl?: string;
  presentAddress?: AddressInput;
  permanentAddress?: AddressInput;
}

interface UserInput {
  email: string;
  password: string;
  role: string;
  UserInfo?: UserInfoInput;
}

const registerUser = async (data: UserInput) => {
  const hash = await argon2.hash(data.password);

  const result = await prisma.user.create({
    data: {
      email: data.email,
      password: hash,
      role: data.role,
      UserInfo: data.UserInfo
        ? {
            create: {
              name: data.UserInfo.name,
              fatherName: data.UserInfo.fatherName,
              motherName: data.UserInfo.motherName,
              phone: data.UserInfo.phone,
              secondaryPhone: data.UserInfo.secondaryPhone,
              role: data.UserInfo.role as any,
              dob: data.UserInfo.dob ? new Date(data.UserInfo.dob) : undefined,
              gender: data.UserInfo.gender,
              nationality: data.UserInfo.nationality,
              nidNumber: data.UserInfo.nidNumber,
              passportNumber: data.UserInfo.passportNumber,
              profilePictureUrl: data.UserInfo.profilePictureUrl,
              presentAddress: data.UserInfo.presentAddress
                ? { create: { ...data.UserInfo.presentAddress } }
                : undefined,
              permanentAddress: data.UserInfo.permanentAddress
                ? { create: { ...data.UserInfo.permanentAddress } }
                : undefined,
            },
          }
        : undefined,
    },
    include: {
      UserInfo: {
        include: {
          presentAddress: true,
          permanentAddress: true,
        },
      },
    },
  });

  return result;
};


export const userServices = {
  registerUser,
};
