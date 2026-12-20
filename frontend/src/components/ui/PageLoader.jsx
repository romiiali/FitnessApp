import Spinner from "./Spinner";

// Shown by <Suspense> for the short moment a lazy page's JS file is downloading.
export default function PageLoader() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <Spinner label="Loading page" />
    </div>
  );
}
