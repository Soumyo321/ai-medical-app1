import { db } from "@/config/db";
import { SessionChatTable, usersTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
export async function POST(req:NextRequest){
    const user = await currentUser();
    try{
const users = await db.select().from(usersTable)
// @ts-ignore
.where(eq(usersTable.email,user?.primaryEmailAddress?.emailAddress))
if(users.length===0){
   const result =  await db.insert(usersTable).values({
        name:user?.firstName||"No Name",
        email:user?.primaryEmailAddress?.emailAddress||"No Email",
        credits:10
        // @ts-ignore
    }).returning({usersTable})
    return NextResponse.json(result);
    // return new Response("User Created", {status:201});
}
return NextResponse.json(users[0]);
// return new Response("User Already Exists", {status:200});
    }
    catch(err){ 
        return new Response("Internal Server Error", {status:500});
    }
// check if user already exist
// if not create a new user
}

