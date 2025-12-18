import { db } from "@/config/db";
import { SessionChatTable, usersTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
// import uuid4 from "uuid4";
import { v4 as uuidv4 } from 'uuid';

export async function POST(req:NextRequest) {
    const {notes,selectDoctor} = await req.json();
    const user = await currentUser();

    try{
        // const sessionId= uuid4();
        const res = await db.insert(SessionChatTable).values({
            sessionId:uuidv4(),
            createdBy: user?.primaryEmailAddress?.emailAddress,
            notes:notes,
            selectedDoctor:selectDoctor,
            createOn:(new Date()).toString()
            // @ts-ignore
        
        }).returning({SessionChatTable})
        return NextResponse.json(res[0]?.SessionChatTable);
    }  
    catch(e){
        return NextResponse.json(e);
    }
    // const {searchParams} = new URL(req.url);
    // const sessionId = searchParams.get('sessionId');
    // const user = await currentUser();

    // const result = await db.select().from(SessionChatTable)
    // // @ts-ignore
    // .where(eq(SessionChatTable.sessionId,sessionId));

    // return NextResponse.json(result[0]);
    

    
}

export async function GET(req:NextRequest){
    const {searchParams} = new URL(req.url);
    const sessionId = searchParams.get('sessionId');
    const user = await currentUser();
    const result =  await db.select().from(SessionChatTable)
    //@ts-ignore
       .where(eq(SessionChatTable.sessionId,sessionId));

    return NextResponse.json(result[0]);
}