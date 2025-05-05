import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

export async function POST(request: Request) {
  try {
    const { jwt: token } = await request.json();
    
    if (!token) {
      return NextResponse.json(
        { error: 'No token provided' },
        { status: 400 }
      );
    }
    
    // Your Unified.to workspace secret would be stored in an environment variable
    const WORKSPACE_SECRET = process.env.UNIFIED_WORKSPACE_SECRET;
    
    if (!WORKSPACE_SECRET) {
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      );
    }
    
    // Verify the JWT with your workspace secret
    const decoded = jwt.verify(token, WORKSPACE_SECRET);
    
    // Return the decoded user information
    return NextResponse.json({
      success: true,
      user: decoded
    });
  } catch (error) {
    console.error('JWT verification error:', error);
    
    return NextResponse.json(
      { error: 'Invalid or expired token' },
      { status: 401 }
    );
  }
} 