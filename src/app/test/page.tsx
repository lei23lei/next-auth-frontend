"use client";

import { getTest } from "@/services/test";
import { useQuery } from "@tanstack/react-query";

export default function TestPage() {
  const { data } = useQuery({
    queryKey: ["test"],
    queryFn: getTest,
  });
  return <div>{data?.message}</div>;
}
