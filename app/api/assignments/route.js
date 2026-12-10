import _ from 'lodash';
import { sql } from '@/lib/db';
import { NextResponse } from 'next/server';
import { readJson, error, isValidDate } from '@/lib/utils';

//2 routes in one route handler, these retrieve data and add new rows

//use this header to declare a http function except change GET to whatever you're trying to do liek POST, PATCH, etc 
export async function GET() {
  const data = await sql`
      SELECT * FROM assignments ORDER BY due_date
  `;

  return Response.json({ rows: data }, { status: 200 });
}


export async function POST (request) {

    const body = await readJson(request); //bascially frontend sends request to backend in json, so we have to store it in a javascript object
    if (!body) return error('request must be in json!', 400);
    
    //now we take each individual property (think columns) of that object and store them in seperate variables
    const name = body.name;
    const category = body.category;
    const dueDate = body.due_date;
    const isPriority = body.is_priority ?? false; //makes it optional

    //validate input very important make sureyou do this 
    if (!name) return error('must have name', 400);
    if (!category) return error('must have category', 400);
    if (!isValidDate(dueDate)) return error('must have deu date', 400);
    if (!_.isBoolean(isPriority)) return error('must mark if priority', 400);

    //using sql to interaeact with the databse, remember to differentiate your column names vs javascript variables
    const [assignment] = await sql`
    INSERT INTO assignments (name, category, due_date, is_priority) 
    VALUES (${name}, ${category}, ${dueDate}, ${isPriority}) 
    RETURNING *
  `;
    //above is your sql query! RETURNING * means to eturnn all the rows we just inserted
    
    return Response.json(assignment, { status: 201 });
    //convert hte javascript object back to json and send it to the frontend
}