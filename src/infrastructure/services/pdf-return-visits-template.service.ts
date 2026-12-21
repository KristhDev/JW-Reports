import { TimeAdapterContract, TranslationAdapterContract } from '@domain/contracts/adapters';
import { DeviceImageServiceContract, PdfReturnVisitsTemplateServiceContract } from '@domain/contracts/services';

import { ReturnVisitEntity } from '@domain/entities';

import { ReturnVisitsTemplateOptions } from '@domain/types';

export class PdfReturnVisitsTemplateService implements PdfReturnVisitsTemplateServiceContract {
    constructor (
        private readonly deviceImageService: DeviceImageServiceContract,
        private readonly timeAdapter: TimeAdapterContract,
        private readonly translationAdapter: TranslationAdapterContract
    ) {}

    private getPdfTemplateStyle (): string {
        return `
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                    font-family: Helvetica, Arial, sans-serif;
                }

                body {
                    padding: 1.5rem;
                }

                .title {
                    color: #292929;
                    font-size: 1.5rem;
                    font-weight: bold;
                    margin-bottom: 2.5rem;
                }

                .return-visits-container {
                    display: grid;
                    gap: 1.5rem;
                }

                .return-visit-card {
                    background-color: #F1F1F1;
                    padding: 1rem;
                }

                .return-visit-card__person-name {
                    color: #000000;
                    font-size: 1.125rem;
                    margin-bottom: 0.5rem;
                }

                .return-visit-card__done-text {
                    color: #4F4F4F;
                    font-size: 0.875rem;
                    margin-bottom: 1rem;
                }

                .return-visit-card__done-text span {
                    color: #496DA7;
                    font-weight: bold;
                }

                .return-visit-card__section {
                    margin-bottom: 1rem;
                }

                .return-visit-card__section-title {
                    color: #000000;
                    font-weight: bold;
                    font-size: 1rem;
                }

                .return-visit-card__section-body {
                    color: #4F4F4F;
                    font-size: 1rem;
                }

                .return-visit-card__section-img {
                    margin-top: 0.5rem;
                    width: 100%;
                }

                .return-visit-card__date {
                    color: #000000;
                    display: flex;
                    font-size: 1rem;
                    font-weight: bold;
                    gap: 0.3rem;
                }

                .return-visit-card__date span {
                    color: #496DA7;
                }
            </style>
        `;
    }

    private generateReturnVisitCardString(returnVisit: ReturnVisitEntity): string {
        const visitMadeLabel = this.translationAdapter.translate('pdf.lables.returnVisits.visitMade');
        const informationLabel = this.translationAdapter.translate('pdf.lables.returnVisits.information');
        const addressLabel = this.translationAdapter.translate('pdf.lables.returnVisits.address');
        const imageLabel = this.translationAdapter.translate('pdf.lables.returnVisits.image');
        const nextVisitLabel = this.translationAdapter.translate('pdf.lables.returnVisits.dateNextVisit');

        const altImage = this.translationAdapter.translate('pdf.alts.image', { name: returnVisit.personName });

        const yes = this.translationAdapter.translate('preaching.ministryParticipations.yes');
        const no = this.translationAdapter.translate('preaching.ministryParticipations.no');

        let card = `
            <div class="return-visit-card">
                <h2 class="return-visit-card__person-name">${ returnVisit.personName }</h2>
                <p class="return-visit-card__done-text">${ visitMadeLabel }: <span>${ returnVisit.done ? yes : no }</span></p>

                <div class="return-visit-card__section">
                    <p class="return-visit-card__section-title">${ informationLabel }</p>
                    <p class="return-visit-card__section-body">${ returnVisit.about }</p>
                </div>

                <div class="return-visit-card__section">
                    <p class="return-visit-card__section-title">${ addressLabel }</p>
                    <p class="return-visit-card__section-body">${ returnVisit.about }</p>
                </div>
        `;

        if (returnVisit?.photo) {
            card += `
                <div class="return-visit-card__section">
                    <p class="return-visit-card__section-title">${ imageLabel }</p>
                    <img
                        alt="${ altImage }"
                        class="return-visit-card__section-img"
                        src="${ returnVisit.photo }"
                    >
                </div>
            `;
        }

        card += `
                <div class="return-visit-card__date">
                    <p>${ nextVisitLabel }</p>
                    <span>${ this.timeAdapter.format(returnVisit.nextVisit, this.timeAdapter.formats.DATE_ONLY) }</span>
                </div>
            </div>
        `;

        return card;
    }

    public async generate({ fullName, returnVisits }: ReturnVisitsTemplateOptions): Promise<string> {
        const returnVisitsWithImageBase64Promise = returnVisits.map(async (returnVisit) => ({
            ...returnVisit,
            photo: returnVisit?.photo ? await this.deviceImageService.getBase64FromUri(returnVisit.photo) : undefined
        }));

        const returnVisitsWithImageBase64 = await Promise.all(returnVisitsWithImageBase64Promise);
        const pdfStyles = this.getPdfTemplateStyle();

        const title = this.translationAdapter.translate('pdf.titles.returnVisits', { name: fullName });

        let template = `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>${ title }</title>

                ${ pdfStyles }
            </head>
            <body>
                <main>
                    <h1 class="title">${ title }</h1>
                    <div class="return-visits-container">
        `;

        returnVisitsWithImageBase64.forEach(returnVisit => {
            template += this.generateReturnVisitCardString(returnVisit);
        });

        template += `
                    </div>
                </main>
            </body>
            </html>
        `;

        return template;
    }
}