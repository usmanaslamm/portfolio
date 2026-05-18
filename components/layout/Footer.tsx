export function Footer() {
  return (
    <footer className="border-t border-border-default bg-surface-card py-8">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Usman Aslam. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
