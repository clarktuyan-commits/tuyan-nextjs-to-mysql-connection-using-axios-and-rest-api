import { NextResponse } from 'next/server';
import { query } from '../../../lib/db'; 

export async function PUT(request, { params }) {
    const awaitedParams = await params;

    const id = awaitedParams.id;

    if (!id) {
        return NextResponse.json({ message: 'User ID is required' }, { status: 400 });
    }

    try {
        const { name, email } = await request.json();

        if (!name || !email) {
            return NextResponse.json({ message: 'Name and email are required for update' }, { status: 400 });
        }

        const result = await query(
            'UPDATE users SET name = ?, email = ? WHERE id = ?',
            [name, email, id] 
        );

        return NextResponse.json({ id, name, email }, { status: 200 });
        
    } catch (error) {
    
    }
}

export async function DELETE(request, { params }) {
    
    const awaitedParams = await params; 
    const id = awaitedParams.id; 

    if (!id) {
        return NextResponse.json({ message: 'User ID is required for deletion' }, { status: 400 });
    }

    try {
        const result = await query(
            'DELETE FROM users WHERE id = ?',
            [id] 
        );

        if (result.affectedRows === 0) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }
        return new NextResponse(null, { status: 204 }); 

    } catch (error) {
        console.error('DELETE Error:', error);
        return NextResponse.json(
            { message: 'Failed to delete user', error: error.message },
            { status: 500 }
        );
    }
}