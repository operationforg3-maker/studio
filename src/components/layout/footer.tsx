export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto py-6 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Aleksandra Gierczyk. All rights reserved.</p>
      </div>
    </footer>
  );
}
