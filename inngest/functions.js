
import { inngest } from "./client";

import prisma from "@/lib/prisma";

//Inngest Function to save user data to a database

export const syncUserCreation = inngest.createFunction(
    {id: 'sync-user-crete'},
    {event: 'clerk/user.created'},
    async({event}) =>{
        const {data} = event
        await prisma.user.create({

        data:{
            id:data.id,
            email: data.email_addresses[0].email_addresses,
            name:`${data.first_name} ${data.last_name}`, 
            image: data.image_url,


        }

        })
    }
)


// Inngest Function to update user data in database
export const syncUserCreation = inngest.createFunction(
    {id: 'sync-user-update'}
    {event:'clerk/user.updated'},
    async (params) => {
        
    }
)