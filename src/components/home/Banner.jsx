import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const Banner = () => {
  return (
    <section className="py-20 md:py-28">
      <Container className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
          Simple & Clean <br className="hidden sm:inline" />
          <span className="text-blue-600">Frontend Application</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
          No backend complexity. Just pure React, Next.js, and Tailwind CSS. Super easy to code and maintain.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/about">
            <Button>Explore About Page</Button>
          </Link>
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-gray-100 text-gray-900 hover:bg-gray-200 border border-gray-200 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700">
              Next.js Docs
            </Button>
          </a>
        </div>
      </Container>
    </section>
  );
};
