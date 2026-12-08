import { sql } from '@/lib/db';

export async function GET(request, { params }) {
    const { id } = await params;
    if (!{id}) return error('request must be in json!', 400);

}