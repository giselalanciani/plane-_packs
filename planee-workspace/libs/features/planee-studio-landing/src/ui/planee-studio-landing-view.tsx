import { PlaneeStudioLandingViewModel } from '../types/planee-studio-landing.types';
import { StudioContact } from './sections/studio-contact';
import { StudioEvents } from './sections/studio-events';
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
 * Vista principal de la feature Planee Studio Landing.
 * Diseño mobile-first blanco con tipografía fluida y secciones animadas.
 * @param props Propiedades de la vista.
 * @returns Layout completo de la landing.
 */
export function PlaneeStudioLandingView({
  viewModel,
}: PlaneeStudioLandingViewProps) {
  return (
    <div className="bg-background">
      <StudioHeader nav={viewModel.nav} />
      <StudioHero hero={viewModel.hero} />
      <StudioServices services={viewModel.services} />
      <StudioEvents events={viewModel.events} />
      <StudioProjects projects={viewModel.projects} />
      <StudioFaq faq={viewModel.faq} />
      <StudioContact contact={viewModel.contact} />
      <StudioFooter footer={viewModel.footer} />
    </div>
  );
}
