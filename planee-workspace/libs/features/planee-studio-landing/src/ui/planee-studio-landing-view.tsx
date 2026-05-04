import { PlaneeStudioLandingViewModel } from '../types/planee-studio-landing.types';
import { StudioContact } from './sections/studio-contact';
import { StudioFaq } from './sections/studio-faq';
import { StudioFooter } from './sections/studio-footer';
import { StudioHeader } from './sections/studio-header';
import { StudioHero } from './sections/studio-hero';
import { StudioProjects } from './sections/studio-projects';
import { StudioServices } from './sections/studio-services';

interface PlaneeStudioLandingViewProps {
  viewModel: PlaneeStudioLandingViewModel;
}

/**
 * Renderiza la presentacion de la feature Planee Studio Landing.
 * @param props Propiedades de la vista.
 * @returns Layout de portada con acceso a la landing legada.
 */
export function PlaneeStudioLandingView({
  viewModel,
}: PlaneeStudioLandingViewProps) {
  return (
    <div className="min-h-screen bg-studio-mist">
      <StudioHeader nav={viewModel.nav} />
      <StudioHero hero={viewModel.hero} />
      <StudioServices services={viewModel.services} />
      <StudioProjects
        projects={viewModel.projects}
        legacyPath={viewModel.legacyPreviewPath}
        legacyLabel={viewModel.legacyLabel}
      />
      <StudioFaq faq={viewModel.faq} />
      <StudioContact contact={viewModel.contact} />
      <StudioFooter footer={viewModel.footer} />
    </div>
  );
}
