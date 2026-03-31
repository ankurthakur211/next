import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  try {
    const resolvedParams = await params; 
    const userId  = Number(resolvedParams.id);
    
    //return NextResponse.json({ userId }); // Postman will show: { "id": "123" }
 

    if (isNaN(userId)) {
      return NextResponse.json(
        { message: "Invalid user ID" },
        { status: 400 }
      );
    }

      const user = await prisma.user.findUnique({
          where: { id: userId },
              select:{
                 id:true,
              name:true,
          email:true
      },
      });

    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(user);

  } catch (error) {
    return NextResponse.json(
      { message: "Error", error: error.message },
      { status: 500 }
    );
  }
}




  
  export async function PUT(req, { params }) {
    try {
      const resolvedParams = await params; 
      const userId = Number(resolvedParams.id);
  
      if (isNaN(userId)) {
        return NextResponse.json(
          { message: "Invalid ID" },
          { status: 400 }
        );
      }
  
      // 📥 get data from body
      const body = await req.json();
  
      const { name, email } = body;
  
      // 🛠 update user
      const updatedUser = await prisma.user.update({
        where: { id: userId },
        data: {
          name,
          email,
        },
      });
  
      return NextResponse.json(updatedUser);
  
    } catch (error) {
      return NextResponse.json(
        { message: "Error", error: error.message },
        { status: 500 }
      );
    }
  }


  

