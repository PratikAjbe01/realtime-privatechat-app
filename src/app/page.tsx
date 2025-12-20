"use client";

import { useUsername } from "@/hooks/use-username";
import { client } from "@/lib/client";
import { useMutation } from "@tanstack/react-query";
import { TtlCommand } from "@upstash/redis";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const router = useRouter();
  const [selectedTTL, setSelectedTTL] = useState(300);
  const [selectedMemberLimit, setSelectedMemberLimit] = useState(2);
  const { username } = useUsername();
  const searchParam = useSearchParams();
  const wasDestroyed = searchParam.get("destroyed") === "true";
  const error = searchParam.get("error");
  const { mutate: createRoom } = useMutation({
    mutationFn: async () => {
      const res = await client.room.create.post({
        ROOM_TTL_SECONDS: selectedTTL,
        memberLimit: selectedMemberLimit,
      });
      if (res.status === 200) {
        router.push(`room/${res.data?.roomId}`);
      }
    },
  });

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        {wasDestroyed && (
          <div className="bg-red-900/50 border border-red-900 p-4 text-center">
            <p
              style={{ color: "var(--text-timer)" }}
              className="text-sm font-bold">
              ROOM DESTROYED
            </p>
            <p
              style={{ color: "var(--text-secondary)" }}
              className="text-xs mt-1">
              All messages were permanently deleted.
            </p>
          </div>
        )}
        {error === "room-not-found" && (
          <div className="bg-red-900/50 border border-red-900 p-4 text-center">
            <p
              style={{ color: "var(--text-timer)" }}
              className="text-sm font-bold">
              ROOM NOT FOUND
            </p>
            <p
              style={{ color: "var(--text-secondary)" }}
              className="text-xs mt-1">
              this room never existed|expired.
            </p>
          </div>
        )}
        {error === "room-full" && (
          <div className="bg-red-900/50 border border-red-900 p-4 text-center">
            <p
              style={{ color: "var(--text-timer)" }}
              className="text-sm font-bold">
              ROOM FULL
            </p>
            <p
              style={{ color: "var(--text-secondary)" }}
              className="text-xs mt-1">
              This room is at maximum capacity
            </p>
          </div>
        )}
        <div className="text-center space-y-2">
          <h1
            style={{ color: "var(--text-primary)" }}
            className="text-2xl font-bold tracking-tight">
            {">"}private_chat
          </h1>
          <p style={{ color: "var(--text-secondary)" }} className="text-sm">
            A private,self-destructing chat room
          </p>
        </div>
        <div className="border border-zinc-800 bg-zinc-900/50 p-6 background-blur-md">
          <div className="space-y-5">
            <div className="space-y-2">
              <label
                htmlFor=""
                style={{ color: "var(--text-secondary)" }}
                className="flex items-center">
                Your Identity
              </label>
              <div className="flex items-center gap-3">
                <div
                  style={{ color: "var(--text-primary)" }}
                  className="flex-1 bg-zinc-950 border border-zinc-800 p-3 text-sm font-mono">
                  {username}
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <label
                htmlFor="ttl"
                style={{ color: "var(--text-secondary)" }}
                className="flex items-center">
                Room Duration
              </label>
              <select
                id="ttl"
                style={{ color: "var(--text-primary)" }}
                value={selectedTTL}
                onChange={(e) => setSelectedTTL(Number(e.target.value))}
                className="w-full bg-zinc-950 border border-zinc-800 p-3 text-sm font-mono appearance-none">
                <option value={300}>5 Minutes</option>
                <option value={600}>10 Minutes</option>
                <option value={1800}>30 Minutes</option>
                <option value={3600}>60 Minutes</option>
              </select>
            </div>
            <div className="space-y-2">
              <label
                htmlFor="memberLimit"
                style={{ color: "var(--text-secondary)" }}
                className="flex items-center">
                Member Limit
              </label>
              <select
                id="memberLimit"
                style={{ color: "var(--text-primary)" }}
                value={selectedMemberLimit}
                onChange={(e) => setSelectedMemberLimit(Number(e.target.value))}
                className="w-full bg-zinc-950 border border-zinc-800 p-3 text-sm font-mono appearance-none">
                <option value={2}>2 Members</option>
                <option value={3}>3 Members</option>
                <option value={4}>4 Members</option>
                <option value={5}>5 Members</option>
              </select>
            </div>
          </div>
          <div className="mt-6">
            <button
              onClick={() => createRoom()}
              className="w-full bg-zinc-100 text-black p-3 text-sm font-bold hover:bg-zinc-50 hover:text-black transition-colors mt-2 cursor-pointer disabled:opacity-50 ">
              CREATE SECURE ROOM
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
