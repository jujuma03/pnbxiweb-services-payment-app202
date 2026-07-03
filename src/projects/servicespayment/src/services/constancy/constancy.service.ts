import { ApplicationRef, ComponentFactoryResolver, Injectable, Injector } from '@angular/core';
import html2canvas from 'html2canvas';
import { TemplateConstancyComponent } from '../../shared/template-constancy/template-constancy.component';
import { ConstancyData } from '../../models/constancy-data.model';

@Injectable({
  providedIn: 'root'
})
export class ConstancyService {
  dynamicHeightClass: number = 781;

  constructor(
    private readonly resolver: ComponentFactoryResolver,
    private readonly injector: Injector,
    private readonly appRef: ApplicationRef
  ) {}

  async generateConstancy(data: ConstancyData): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        const factory = this.resolver.resolveComponentFactory(TemplateConstancyComponent);
        const componentRef = factory.create(this.injector);

        componentRef.instance.data = data;
        componentRef.changeDetectorRef.detectChanges();

        this.appRef.attachView(componentRef.hostView);
        const domElem = (componentRef.hostView as any).rootNodes[0] as HTMLElement;

        domElem.style.position = 'absolute';
        domElem.style.top = '-9999px';
        document.body.appendChild(domElem);

        setTimeout(() => {
          this.dynamicHeightClass = domElem.offsetHeight;
          this.replaceSpecificSVGWithImage(domElem, '#svgcheck').then(() => {
            html2canvas(domElem, {
              width: 430,
              height: this.dynamicHeightClass,
              backgroundColor: null,
              scale: 2
            }).then((canvas) => {
              const link = document.createElement('a');
              link.download = 'constancia.jpg';
              link.href = canvas.toDataURL('image/jpeg');
              link.click();
  
              // Limpieza
              this.appRef.detachView(componentRef.hostView);
              componentRef.destroy();
              document.body.removeChild(domElem);
              resolve();
            }).catch((error) => {
              reject(error);
            });
          });
        }, 100);
      } catch (error) {
        reject(error);
      }
    });
  }

  private replaceSpecificSVGWithImage(container: HTMLElement, svgSelector: string): Promise<void> {
    return new Promise((resolve) => {
      const svgElement = container.querySelector(svgSelector) as SVGElement;
      if (!svgElement) {
        console.warn(`No se encontró el SVG con selector: ${svgSelector}`);
        resolve();
        return;
      }
  
      const serializer = new XMLSerializer();
      const svgString = serializer.serializeToString(svgElement);
      const base64Svg = `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svgString)))}`;
  
      const img = new Image();
      img.src = base64Svg;
  
      img.onload = () => {
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = svgElement.clientWidth || 100;
        tempCanvas.height = svgElement.clientHeight || 100;
  
        const ctx = tempCanvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, tempCanvas.width, tempCanvas.height);
        }
  
        const imgElement = document.createElement('img');
        imgElement.src = tempCanvas.toDataURL('image/png');
        imgElement.width = tempCanvas.width;
        imgElement.height = tempCanvas.height;
  
        svgElement.replaceWith(imgElement);
        resolve();
      };
    });
  }
}
