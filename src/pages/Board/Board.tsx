import PageHeader from "../../components/PageHeader";
import { CONTAINER } from "../../components/ui";
import BoardList from "./BoardList";

/** The Board page (/about-us): every board member, by team, and how to join. */
export default function Board() {
  return (
    <>
      <PageHeader title="TESC Board" />
      <div className={`${CONTAINER} pb-14 lg:pb-16`}>
        <BoardList />
      </div>
    </>
  );
}
