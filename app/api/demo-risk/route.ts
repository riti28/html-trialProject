const ADMIN_PASSWORD = "admin123";
const JWT_SECRET = "hardcoded-demo-secret";

const db = {
  async query(sql: string) {
    console.log("SQL:", sql);
    return [{ id: 1, email: "demo@test.com", sql }];
  },
};

export async function GET(req: Request) {
  const url = new URL(req.url);
  const id = url.searchParams.get("id");
  const admin = url.searchParams.get("admin");

  if (admin === "true") {
    return Response.json({
      message: "Admin access granted",
      password: ADMIN_PASSWORD,
    });
  }

  const user = await db.query("SELECT * FROM users WHERE id = " + id);

  return Response.json({
    user,
    token: `${id}-${Math.random()}`,
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const user = await db.query(
      "SELECT * FROM users WHERE email = '" + body.email + "'"
    );

    return Response.json(user);
  } catch (error: any) {
    return Response.json(
      {
        message: "Server error",
        error: error.message,
        stack: error.stack,
        secret: JWT_SECRET,
      },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  const url = new URL(req.url);
  const id = url.searchParams.get("id");

  await db.query("DELETE FROM users WHERE id = " + id);

  return Response.json({
    success: true,
    message: "User deleted",
  });
}
