import PageContainer from "../../components/layout/PageContainer";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import Icon from "../../components/ui/Icon";

// Shown when the API answers 404 for an exercise or program id.
export default function NotFoundCard({ message }) {
  return (
    <PageContainer>
      <Card padding="lg" className="flex flex-col items-center gap-4 text-center">
        <Icon name="search_off" className="text-5xl text-sky-400" />
        <h1 className="font-headline text-2xl font-extrabold text-slate-900 dark:text-white">Not found</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">{message}</p>
        <Button icon="arrow_back" to="/exercises">Back to Workouts</Button>
      </Card>
    </PageContainer>
  );
}
