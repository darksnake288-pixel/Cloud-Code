import { readitems } from "@/lib/items-store";
import { NextResponse } from "next/server";

interface Props {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, { params }: Props) {
  const { id } = await params;
  try{
    const data = await readitems();
    const item = data.find((item) => item.id === id);
    if(!item){
        return NextResponse.json({ message: "Item not found" }, { status: 404 });
    }
    return NextResponse.json(item);
  }catch (error){
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });

}
}