export const metadata = {
  title: 'Home'
};

export default function HomePage() {
  return (
    <div className="animate-appear">
      <h2 className="text-3xl font-bold mb-4">Welcome to Billy&apos;s Computer Repair Shop</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-card rounded-lg border">
          <h3 className="text-xl font-semibold mb-2">Our Services</h3>
          <ul className="space-y-2">
            <li>• Computer Diagnostics</li>
            <li>• Hardware Repairs</li>
            <li>• Software Installation</li>
            <li>• Data Recovery</li>
            <li>• Virus Removal</li>
          </ul>
        </div>
        <div className="p-6 bg-card rounded-lg border">
          <h3 className="text-xl font-semibold mb-2">Contact Info</h3>
          <p className="mb-2">
            <strong>Address:</strong>
            <br />
            42 Wallaby Way
            <br />
            Sydney, NSW 2000
            <br />
            Australia
          </p>
          <p className="mb-2">
            <strong>Hours:</strong>
            <br />
            Daily 9:00 AM - 5:00 PM
          </p>
          <p>
            <strong>Phone:</strong>
            <br />
            <a href="tel:5555555555" className="text-primary hover:underline">
              555-555-5555
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
