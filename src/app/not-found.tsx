import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Not Found',
  description: 'Could not find requested resource'
};

export default function NotFound() {
  return (
    <div className="px-2 w-full">
      <div className="flex flex-col mx-auto py-4 justify-center items-center gap-4">
        <h2>Page Not Found</h2>
        <Image
          className="rounded-xl m-0"
          src="/images/not-found-1024x1024.png"
          alt="Page Not Found"
          width={300}
          height={300}
          sizes="300px"
          priority={true}
          title="Page Not Found"
        />
        <Link href="/home" className="text-primary hover:underline">
          Return Home
        </Link>
      </div>
    </div>
  );
}
