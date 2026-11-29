import { Icon } from "@/shared/components/Icon";
import { hasApprovedResume, resumeUrl } from "./resume.data";

export function ResumeLink() {
  if (!hasApprovedResume()) return null;
  return <div className="flex flex-wrap items-center gap-3">
    <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline"><Icon name="external" size={17}/> Ver CV</a>
    <a href={resumeUrl} download="CV_Josue_Garcia.pdf" className="btn btn-outline"><Icon name="download" size={17}/> Descargar CV</a>
  </div>;
}
