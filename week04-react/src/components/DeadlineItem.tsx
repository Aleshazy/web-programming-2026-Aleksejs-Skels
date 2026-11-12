import type { Deadline } from '../types';
interface DeadlineItemProps { deadline: Deadline; }
function DeadlineItem({ deadline }: DeadlineItemProps) {
  return (
    <div className="deadline-item">
      <div className="deadline-item-left"><h4>{deadline.title}</h4><span>{deadline.course}</span></div>
      <div className="deadline-item-right"><strong>{deadline.date}</strong><span>{deadline.time}</span></div>
    </div>
  );
}
export default DeadlineItem;
