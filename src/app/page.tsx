import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-black bg-home-img bg-cover bg-center">
      <main className="flex flex-col justify-center text-center max-w-screen-lg mx-auto h-dvh">
        <div className="flex flex-col gap-6 p-12 rounded-xl bg-black/80 w-4/5 sm:max-w-96 mx-auto text-white sm:text-2xl">
          <h1 className="text-4xl font-bold">Billy&apos;s Computer Repair Shop</h1>
          <address>
            42 Wallaby Way
            <br />
            Sydney, NSW 2000
            <br />
            Australia
          </address>
          <p>Open Daily 9:00 AM to 5:00 PM</p>
          <Link href="tel:5555555555" className="hover:underline">
            555-555-5555
          </Link>
        </div>
      </main>
    </div>
  );
}
