import WorkerCard from './WorkerCard';

export default function WorkerGrid({ items }) {
  return (
    <div className="grid grid-2">
      {items.map(w => <WorkerCard key={w.id} worker={w} />)}
    </div>
  );
}