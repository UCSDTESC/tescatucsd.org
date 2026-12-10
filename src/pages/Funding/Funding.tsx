import PageHeader from "../../components/PageHeader";
import StfChat from "../../components/StfChat/StfChat";
import TextLink from "../../components/TextLink";
import { CONTAINER } from "../../components/ui";
import { useScrollToHashOnLoad } from "../../hooks/useScrollToHashOnLoad";
import ProjectFund from "./ProjectFund";
import TravelFund from "./TravelFund";

/**
 * The Funding page: one sentence that names the two funds (each name jumps to its fund), then the complete
 * Student Travel Fund policy, then the Student Project Fund. Each fund has a narrow column that sums it up
 * beside its full text.
 * The chat button for travel fund questions floats in the bottom right corner.
 */
export default function Funding() {
  useScrollToHashOnLoad();

  return (
    <>
      <PageHeader title="Funding">
        TESC runs two funds for Jacobs School of Engineering undergraduates: the <TextLink href="#travel-fund">Student Travel Fund</TextLink> for
        conferences and competitions, and the <TextLink href="#project-fund">Student Project Fund</TextLink> for engineering projects. You pay
        first, then TESC reimburses you.
      </PageHeader>
      <div className={`${CONTAINER} pb-16 pt-4`}>
        <div className="space-y-16 lg:space-y-20">
          <TravelFund />
          <ProjectFund />
        </div>
      </div>
      <StfChat />
    </>
  );
}
