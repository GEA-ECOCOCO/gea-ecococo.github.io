/* Generador de orden de pedido en PDF, sin librerías ni servidor.
   Corre en el dispositivo del cliente; no se guarda ni se envía nada. */
(function(){
  'use strict';
  var W=612,H=792,M=40;
  // Colores de marca (0-1)
  var C={carbon:[.102,.102,.102],brasa:[.91,.365,.016],crema:[.961,.941,.902],bosque:[.176,.416,.31],coco:[.42,.259,.149],gris:[.35,.32,.28],blanco:[1,1,1]};
  // Anchos Helvetica (1/1000 em) solo para caracteres usados al alinear importes; el resto se estima
  var WD={' ':278,',':278,'.':278,'0':556,'1':556,'2':556,'3':556,'4':556,'5':556,'6':556,'7':556,'8':556,'9':556,'Q':778,'×':584,'x':500,'-':333};
  function tw(s,size,bold){var w=0;for(var i=0;i<s.length;i++){var c=s.charAt(i);w+=(WD[c]!==undefined?WD[c]:(bold?580:540))}return w*size/1000}
  // Codificación WinAnsi: Latin-1 + algunos signos; lo demás se sustituye
  var EXTRA={'–':150,'—':151,'•':149,'×':215,'·':183,'“':147,'”':148,'‘':145,'’':146,'…':133,'€':128};
  function enc(s){
    var o='';
    for(var i=0;i<s.length;i++){
      var ch=s.charAt(i),n=s.charCodeAt(i);
      if(EXTRA[ch]!==undefined)n=EXTRA[ch];
      else if(n>255||n<32)n=63;
      if(ch==='('||ch==='\\'||ch===')')o+='\\'+ch;
      else if(n<32||n>126)o+='\\'+('00'+n.toString(8)).slice(-3);
      else o+=ch;
    }
    return o;
  }
  function col(a){return a[0].toFixed(3)+' '+a[1].toFixed(3)+' '+a[2].toFixed(3)}
  function Doc(){this.s=[]}
  Doc.prototype.rect=function(x,y,w,h,fill){this.s.push(col(fill)+' rg '+x+' '+(H-y-h)+' '+w+' '+h+' re f')};
/*LOGO-START (generado por brand/make_pdf_logo.py; no editar a mano)*/
  var LG={vb:[-124, -168, 976.2, 292],sw:22,arc:'111.00 0.00 m 111.00 51.68 75.33 96.53 24.97 108.16 c -25.39 119.78 -77.11 95.11 -99.77 48.66 c -122.42 2.21 -110.02 -53.74 -69.85 -86.26 c -29.69 -118.79 27.61 -119.29 68.34 -87.47 c 44.42 -56.85 l 17.95 -77.54 -19.30 -77.21 -45.41 -56.07 c -71.51 -34.93 -79.57 1.43 -64.85 31.63 c -50.12 61.82 -16.50 77.86 16.23 70.30 c 48.96 62.74 72.15 33.59 72.15 0.00 c h',bar:'0.00 0.00 111.00 38.85 re',leaf:'61.28 -68.05 m 47.48 -35.88 57.50 -15.32 91.35 -6.39 c 108.48 -40.19 98.45 -60.74 61.28 -68.05 c h',rib:'61.28 -68.05 m 91.35 -6.39 l',eco:'198.11 13.00 m 198.11 -67.66 l 261.27 -67.66 l 261.27 -49.97 l 220.62 -49.97 l 220.62 -4.68 l 262.80 -4.68 l 262.80 13.00 l h 219.02 -19.43 m 219.02 -36.41 l 256.48 -36.41 l 256.48 -19.43 l h 320.67 14.59 m 314.31 14.59 308.43 13.58 303.02 11.54 c 297.61 9.50 292.92 6.61 288.95 2.86 c 284.98 -0.89 281.89 -5.32 279.68 -10.44 c 277.48 -15.55 276.38 -21.18 276.38 -27.33 c 276.38 -33.48 277.48 -39.11 279.68 -44.22 c 281.89 -49.33 284.98 -53.76 288.97 -57.51 c 292.95 -61.27 297.65 -64.16 303.06 -66.20 c 308.47 -68.23 314.35 -69.25 320.71 -69.25 c 328.14 -69.25 334.80 -67.96 340.68 -65.37 c 346.56 -62.78 351.45 -59.02 355.35 -54.08 c 340.86 -40.94 l 338.29 -44.01 335.43 -46.35 332.29 -47.98 c 329.15 -49.61 325.66 -50.42 321.84 -50.42 c 318.52 -50.42 315.49 -49.88 312.76 -48.79 c 310.03 -47.70 307.67 -46.14 305.68 -44.10 c 303.70 -42.06 302.15 -39.61 301.05 -36.77 c 299.95 -33.93 299.40 -30.78 299.40 -27.33 c 299.40 -23.87 299.95 -20.73 301.05 -17.88 c 302.15 -15.04 303.70 -12.60 305.68 -10.56 c 307.67 -8.52 310.03 -6.95 312.76 -5.86 c 315.49 -4.78 318.52 -4.23 321.84 -4.23 c 325.66 -4.23 329.15 -5.05 332.29 -6.67 c 335.43 -8.30 338.29 -10.66 340.86 -13.75 c 355.35 -0.61 l 351.45 4.28 346.56 8.03 340.68 10.66 c 334.80 13.28 328.13 14.59 320.67 14.59 c h 410.34 14.59 m 403.88 14.59 397.91 13.56 392.43 11.48 c 386.96 9.41 382.21 6.48 378.20 2.70 c 374.19 -1.07 371.07 -5.52 368.84 -10.62 c 366.61 -15.72 365.49 -21.30 365.49 -27.37 c 365.49 -33.43 366.61 -38.99 368.84 -44.06 c 371.07 -49.12 374.19 -53.55 378.20 -57.35 c 382.22 -61.14 386.96 -64.07 392.43 -66.14 c 397.89 -68.21 403.85 -69.25 410.29 -69.25 c 416.78 -69.25 422.74 -68.22 428.17 -66.15 c 433.61 -64.08 438.34 -61.16 442.34 -57.37 c 446.35 -53.59 449.47 -49.16 451.70 -44.08 c 453.94 -39.00 455.05 -33.43 455.05 -27.36 c 455.05 -21.29 453.94 -15.70 451.70 -10.59 c 449.47 -5.48 446.35 -1.04 442.35 2.73 c 438.34 6.51 433.61 9.43 428.17 11.49 c 422.74 13.56 416.79 14.59 410.34 14.59 c h 410.28 -4.23 m 413.37 -4.23 416.23 -4.78 418.86 -5.87 c 421.49 -6.96 423.79 -8.52 425.77 -10.54 c 427.74 -12.57 429.27 -15.00 430.37 -17.83 c 431.48 -20.67 432.03 -23.84 432.03 -27.34 c 432.03 -30.84 431.48 -34.00 430.38 -36.83 c 429.28 -39.66 427.75 -42.08 425.77 -44.11 c 423.80 -46.13 421.50 -47.69 418.87 -48.78 c 416.24 -49.88 413.38 -50.42 410.29 -50.42 c 407.21 -50.42 404.34 -49.88 401.71 -48.78 c 399.07 -47.69 396.76 -46.13 394.78 -44.10 c 392.80 -42.08 391.27 -39.65 390.17 -36.82 c 389.07 -33.99 388.52 -30.83 388.52 -27.34 c 388.52 -23.85 389.07 -20.68 390.16 -17.85 c 391.26 -15.01 392.80 -12.58 394.78 -10.54 c 396.75 -8.51 399.06 -6.95 401.70 -5.86 c 404.34 -4.78 407.20 -4.23 410.28 -4.23 c h',coco:'512.26 14.59 m 505.90 14.59 500.02 13.58 494.61 11.54 c 489.20 9.50 484.51 6.61 480.54 2.86 c 476.57 -0.89 473.48 -5.32 471.27 -10.44 c 469.07 -15.55 467.97 -21.18 467.97 -27.33 c 467.97 -33.48 469.07 -39.11 471.27 -44.22 c 473.48 -49.33 476.57 -53.76 480.56 -57.51 c 484.54 -61.27 489.24 -64.16 494.65 -66.20 c 500.06 -68.23 505.94 -69.25 512.30 -69.25 c 519.73 -69.25 526.39 -67.96 532.27 -65.37 c 538.15 -62.78 543.04 -59.02 546.94 -54.08 c 532.45 -40.94 l 529.88 -44.01 527.02 -46.35 523.88 -47.98 c 520.74 -49.61 517.25 -50.42 513.43 -50.42 c 510.11 -50.42 507.08 -49.88 504.35 -48.79 c 501.62 -47.70 499.26 -46.14 497.27 -44.10 c 495.29 -42.06 493.75 -39.61 492.64 -36.77 c 491.54 -33.93 490.99 -30.78 490.99 -27.33 c 490.99 -23.87 491.54 -20.73 492.64 -17.88 c 493.75 -15.04 495.29 -12.60 497.27 -10.56 c 499.26 -8.52 501.62 -6.95 504.35 -5.86 c 507.08 -4.78 510.11 -4.23 513.43 -4.23 c 517.25 -4.23 520.74 -5.05 523.88 -6.67 c 527.02 -8.30 529.88 -10.66 532.45 -13.75 c 546.94 -0.61 l 543.04 4.28 538.15 8.03 532.27 10.66 c 526.39 13.28 519.72 14.59 512.26 14.59 c h 601.93 14.59 m 595.47 14.59 589.50 13.56 584.03 11.48 c 578.55 9.41 573.80 6.48 569.79 2.70 c 565.78 -1.07 562.66 -5.52 560.43 -10.62 c 558.20 -15.72 557.08 -21.30 557.08 -27.37 c 557.08 -33.43 558.20 -38.99 560.43 -44.06 c 562.66 -49.12 565.78 -53.55 569.79 -57.35 c 573.81 -61.14 578.55 -64.07 584.02 -66.14 c 589.48 -68.21 595.44 -69.25 601.88 -69.25 c 608.37 -69.25 614.33 -68.22 619.77 -66.15 c 625.20 -64.08 629.93 -61.16 633.94 -57.37 c 637.94 -53.59 641.06 -49.16 643.29 -44.08 c 645.53 -39.00 646.64 -33.43 646.64 -27.36 c 646.64 -21.29 645.53 -15.70 643.30 -10.59 c 641.06 -5.48 637.95 -1.04 633.94 2.73 c 629.93 6.51 625.20 9.43 619.77 11.49 c 614.33 13.56 608.38 14.59 601.93 14.59 c h 601.88 -4.23 m 604.96 -4.23 607.82 -4.78 610.45 -5.87 c 613.08 -6.96 615.39 -8.52 617.36 -10.54 c 619.33 -12.57 620.86 -15.00 621.96 -17.83 c 623.07 -20.67 623.62 -23.84 623.62 -27.34 c 623.62 -30.84 623.07 -34.00 621.97 -36.83 c 620.87 -39.66 619.34 -42.08 617.36 -44.11 c 615.39 -46.13 613.09 -47.69 610.46 -48.78 c 607.83 -49.88 604.97 -50.42 601.88 -50.42 c 598.80 -50.42 595.93 -49.88 593.30 -48.78 c 590.66 -47.69 588.35 -46.13 586.37 -44.10 c 584.39 -42.08 582.86 -39.65 581.76 -36.82 c 580.66 -33.99 580.11 -30.83 580.11 -27.34 c 580.11 -23.85 580.66 -20.68 581.75 -17.85 c 582.85 -15.01 584.39 -12.58 586.37 -10.54 c 588.34 -8.51 590.65 -6.95 593.29 -5.86 c 595.93 -4.78 598.79 -4.23 601.88 -4.23 c h 703.85 14.59 m 697.50 14.59 691.61 13.58 686.20 11.54 c 680.79 9.50 676.10 6.61 672.13 2.86 c 668.16 -0.89 665.07 -5.32 662.86 -10.44 c 660.66 -15.55 659.56 -21.18 659.56 -27.33 c 659.56 -33.48 660.66 -39.11 662.86 -44.22 c 665.07 -49.33 668.16 -53.76 672.15 -57.51 c 676.13 -61.27 680.83 -64.16 686.24 -66.20 c 691.65 -68.23 697.53 -69.25 703.89 -69.25 c 711.32 -69.25 717.98 -67.96 723.86 -65.37 c 729.74 -62.78 734.63 -59.02 738.53 -54.08 c 724.04 -40.94 l 721.47 -44.01 718.61 -46.35 715.47 -47.98 c 712.33 -49.61 708.85 -50.42 705.02 -50.42 c 701.70 -50.42 698.68 -49.88 695.94 -48.79 c 693.21 -47.70 690.85 -46.14 688.86 -44.10 c 686.88 -42.06 685.34 -39.61 684.23 -36.77 c 683.13 -33.93 682.58 -30.78 682.58 -27.33 c 682.58 -23.87 683.13 -20.73 684.23 -17.88 c 685.34 -15.04 686.88 -12.60 688.86 -10.56 c 690.85 -8.52 693.21 -6.95 695.94 -5.86 c 698.68 -4.78 701.70 -4.23 705.02 -4.23 c 708.85 -4.23 712.33 -5.05 715.47 -6.67 c 718.61 -8.30 721.47 -10.66 724.04 -13.75 c 738.53 -0.61 l 734.63 4.28 729.74 8.03 723.86 10.66 c 717.98 13.28 711.31 14.59 703.85 14.59 c h 793.52 14.59 m 787.06 14.59 781.09 13.56 775.62 11.48 c 770.14 9.41 765.39 6.48 761.38 2.70 c 757.37 -1.07 754.25 -5.52 752.02 -10.62 c 749.79 -15.72 748.67 -21.30 748.67 -27.37 c 748.67 -33.43 749.79 -38.99 752.02 -44.06 c 754.25 -49.12 757.37 -53.55 761.38 -57.35 c 765.40 -61.14 770.14 -64.07 775.61 -66.14 c 781.07 -68.21 787.03 -69.25 793.47 -69.25 c 799.96 -69.25 805.92 -68.22 811.36 -66.15 c 816.79 -64.08 821.52 -61.16 825.53 -57.37 c 829.53 -53.59 832.65 -49.16 834.89 -44.08 c 837.12 -39.00 838.23 -33.43 838.23 -27.36 c 838.23 -21.29 837.12 -15.70 834.89 -10.59 c 832.66 -5.48 829.54 -1.04 825.53 2.73 c 821.52 6.51 816.79 9.43 811.36 11.49 c 805.92 13.56 799.97 14.59 793.52 14.59 c h 793.47 -4.23 m 796.55 -4.23 799.41 -4.78 802.04 -5.87 c 804.67 -6.96 806.98 -8.52 808.95 -10.54 c 810.92 -12.57 812.45 -15.00 813.56 -17.83 c 814.66 -20.67 815.21 -23.84 815.21 -27.34 c 815.21 -30.84 814.66 -34.00 813.56 -36.83 c 812.46 -39.66 810.93 -42.08 808.95 -44.11 c 806.98 -46.13 804.68 -47.69 802.05 -48.78 c 799.42 -49.88 796.56 -50.42 793.47 -50.42 c 790.39 -50.42 787.52 -49.88 784.89 -48.78 c 782.25 -47.69 779.94 -46.13 777.96 -44.10 c 775.99 -42.08 774.45 -39.65 773.35 -36.82 c 772.25 -33.99 771.70 -30.83 771.70 -27.34 c 771.70 -23.85 772.25 -20.68 773.34 -17.85 c 774.44 -15.01 775.98 -12.58 777.96 -10.54 c 779.93 -8.51 782.24 -6.95 784.88 -5.86 c 787.52 -4.78 790.38 -4.23 793.47 -4.23 c h',sub:'204.84 71.25 m 203.20 71.25 201.69 70.98 200.31 70.44 c 198.92 69.90 197.72 69.14 196.70 68.15 c 195.67 67.17 194.88 66.01 194.31 64.69 c 193.75 63.36 193.46 61.91 193.46 60.33 c 193.46 58.75 193.75 57.29 194.31 55.97 c 194.88 54.64 195.68 53.48 196.71 52.50 c 197.74 51.52 198.95 50.75 200.33 50.22 c 201.72 49.68 203.24 49.41 204.89 49.41 c 206.59 49.41 208.14 49.68 209.54 50.23 c 210.94 50.78 212.13 51.60 213.12 52.69 c 211.20 54.61 l 210.33 53.74 209.38 53.11 208.36 52.72 c 207.34 52.32 206.22 52.12 205.02 52.12 c 203.79 52.12 202.66 52.33 201.62 52.73 c 200.58 53.14 199.68 53.71 198.91 54.45 c 198.15 55.18 197.56 56.05 197.14 57.05 c 196.73 58.05 196.52 59.14 196.52 60.33 c 196.52 61.50 196.73 62.58 197.14 63.58 c 197.56 64.58 198.15 65.45 198.91 66.19 c 199.68 66.94 200.58 67.51 201.61 67.92 c 202.64 68.33 203.77 68.53 204.99 68.53 c 206.13 68.53 207.22 68.35 208.26 68.00 c 209.31 67.64 210.28 67.05 211.18 66.22 c 212.91 68.53 l 211.86 69.42 210.62 70.10 209.21 70.56 c 207.79 71.02 206.33 71.25 204.84 71.25 c h 212.91 68.53 m 209.99 68.13 l 209.99 60.21 l 212.91 60.21 l h 267.42 71.00 m 267.42 49.65 l 282.48 49.65 l 282.48 52.29 l 270.45 52.29 l 270.45 68.36 l 282.91 68.36 l 282.91 71.00 l h 270.19 61.45 m 270.19 58.86 l 281.16 58.86 l 281.16 61.45 l h 333.27 71.00 m 342.95 49.65 l 345.96 49.65 l 355.66 71.00 l 352.46 71.00 l 343.83 51.35 l 345.06 51.35 l 336.42 71.00 l h 337.39 65.67 m 338.23 63.21 l 350.24 63.21 l 351.11 65.67 l h 473.91 71.25 m 472.30 71.25 470.80 70.98 469.43 70.44 c 468.05 69.90 466.86 69.14 465.85 68.15 c 464.84 67.17 464.05 66.01 463.48 64.69 c 462.91 63.36 462.63 61.91 462.63 60.33 c 462.63 58.75 462.91 57.29 463.48 55.97 c 464.05 54.64 464.84 53.48 465.86 52.50 c 466.88 51.52 468.08 50.75 469.45 50.22 c 470.83 49.68 472.32 49.41 473.94 49.41 c 475.58 49.41 477.10 49.69 478.50 50.25 c 479.90 50.80 481.08 51.64 482.05 52.74 c 480.08 54.66 l 479.26 53.79 478.35 53.15 477.33 52.74 c 476.32 52.33 475.23 52.12 474.07 52.12 c 472.86 52.12 471.75 52.33 470.73 52.73 c 469.71 53.14 468.82 53.71 468.07 54.45 c 467.31 55.18 466.73 56.05 466.31 57.05 c 465.90 58.05 465.69 59.14 465.69 60.33 c 465.69 61.51 465.90 62.60 466.31 63.60 c 466.73 64.60 467.31 65.47 468.07 66.20 c 468.82 66.94 469.71 67.51 470.73 67.92 c 471.75 68.33 472.86 68.53 474.07 68.53 c 475.23 68.53 476.32 68.32 477.33 67.91 c 478.35 67.49 479.26 66.85 480.08 65.96 c 482.05 67.88 l 481.08 68.99 479.90 69.82 478.50 70.39 c 477.10 70.96 475.57 71.25 473.91 71.25 c h 531.54 71.00 m 541.22 49.65 l 544.23 49.65 l 553.93 71.00 l 550.73 71.00 l 542.10 51.35 l 543.33 51.35 l 534.69 71.00 l h 535.65 65.67 m 536.50 63.21 l 548.50 63.21 l 549.38 65.67 l h 605.77 71.00 m 605.77 49.65 l 614.11 49.65 l 616.87 49.65 619.04 50.31 620.63 51.63 c 622.21 52.94 623.01 54.77 623.01 57.10 c 623.01 58.64 622.65 59.96 621.94 61.06 c 621.22 62.17 620.20 63.02 618.88 63.61 c 617.55 64.21 615.96 64.51 614.11 64.51 c 607.45 64.51 l 608.80 63.10 l 608.80 71.00 l h 620.05 71.00 m 614.60 63.25 l 617.89 63.25 l 623.36 71.00 l h 608.80 63.40 m 607.45 61.92 l 614.01 61.92 l 615.96 61.92 617.44 61.49 618.45 60.65 c 619.45 59.80 619.95 58.62 619.95 57.10 c 619.95 55.57 619.45 54.38 618.45 53.54 c 617.44 52.71 615.96 52.29 614.01 52.29 c 607.45 52.29 l 608.80 50.79 l h 676.61 71.00 m 676.61 49.65 l 686.19 49.65 l 688.64 49.65 690.53 50.14 691.86 51.13 c 693.18 52.11 693.85 53.46 693.85 55.18 c 693.85 56.32 693.58 57.30 693.06 58.10 c 692.53 58.90 691.83 59.51 690.96 59.93 c 690.09 60.35 689.15 60.56 688.14 60.56 c 688.68 59.65 l 689.90 59.65 690.98 59.86 691.92 60.28 c 692.86 60.71 693.60 61.34 694.14 62.17 c 694.68 63.00 694.95 64.02 694.95 65.24 c 694.95 67.06 694.27 68.48 692.90 69.49 c 691.54 70.50 689.50 71.00 686.80 71.00 c h 679.64 68.51 m 686.66 68.51 l 688.36 68.51 689.65 68.23 690.55 67.67 c 691.45 67.11 691.90 66.21 691.90 64.98 c 691.90 63.75 691.45 62.85 690.55 62.28 c 689.65 61.71 688.36 61.43 686.66 61.43 c 679.38 61.43 l 679.38 58.94 l 685.90 58.94 l 687.45 58.94 688.65 58.66 689.51 58.10 c 690.36 57.53 690.79 56.68 690.79 55.54 c 690.79 54.40 690.36 53.55 689.51 52.98 c 688.65 52.42 687.45 52.14 685.90 52.14 c 679.64 52.14 l h 757.98 71.25 m 756.35 71.25 754.85 70.97 753.46 70.42 c 752.07 69.88 750.87 69.11 749.85 68.13 c 748.83 67.14 748.03 65.99 747.47 64.67 c 746.90 63.34 746.62 61.90 746.62 60.33 c 746.62 58.76 746.90 57.31 747.47 55.99 c 748.03 54.66 748.83 53.51 749.85 52.52 c 750.87 51.53 752.08 50.77 753.46 50.22 c 754.84 49.68 756.34 49.41 757.98 49.41 c 759.61 49.41 761.12 49.68 762.49 50.22 c 763.87 50.76 765.07 51.52 766.09 52.50 c 767.11 53.49 767.90 54.64 768.46 55.97 c 769.03 57.30 769.31 58.75 769.31 60.33 c 769.31 61.91 769.03 63.36 768.46 64.69 c 767.90 66.01 767.11 67.17 766.09 68.15 c 765.07 69.13 763.87 69.89 762.49 70.43 c 761.12 70.98 759.62 71.25 757.98 71.25 c h 757.98 68.53 m 759.17 68.53 760.26 68.33 761.27 67.92 c 762.27 67.51 763.15 66.93 763.89 66.19 c 764.64 65.45 765.22 64.58 765.63 63.59 c 766.05 62.59 766.26 61.50 766.26 60.32 c 766.26 59.13 766.05 58.05 765.64 57.06 c 765.22 56.07 764.64 55.21 763.90 54.46 c 763.15 53.72 762.28 53.14 761.27 52.74 c 760.27 52.33 759.17 52.12 757.98 52.12 c 756.79 52.12 755.69 52.33 754.68 52.74 c 753.67 53.15 752.79 53.72 752.04 54.47 c 751.30 55.21 750.71 56.08 750.30 57.07 c 749.88 58.06 749.68 59.14 749.68 60.32 c 749.68 61.50 749.88 62.58 750.30 63.58 c 750.71 64.57 751.29 65.44 752.04 66.19 c 752.79 66.94 753.67 67.52 754.68 67.92 c 755.69 68.33 756.79 68.53 757.98 68.53 c h 755.68 47.91 m 759.85 43.94 l 763.56 43.94 l 758.45 47.91 l h 822.64 71.00 m 822.64 49.65 l 825.14 49.65 l 839.24 67.18 l 837.96 67.18 l 837.96 49.65 l 840.99 49.65 l 840.99 71.00 l 838.49 71.00 l 824.39 53.47 l 825.67 53.47 l 825.67 71.00 l h',
    v:{blanco:{g:[1,1,1],lf:[.714,.949,.235],eco:[.714,.949,.235],coco:[1,.478,.102],sub:[.827,.886,.839]},
       color:{g:[.043,.302,.122],lf:[.122,.635,.227],eco:[.122,.635,.227],coco:[.91,.38,.039],sub:[.29,.388,.314]},
       negro:{g:[.067,.067,.067],lf:[.067,.067,.067],eco:[.067,.067,.067],coco:[.067,.067,.067],sub:[.067,.067,.067]}}};
  /* Logotipo oficial ECOCOCO · GEA Carbón en vectores: logo(x,y,ancho,variante,colorDeFondo) */
  Doc.prototype.logo=function(x,y,wd,v,bg){
    var sc=wd/LG.vb[2],c=LG.v[v||'color'],e=x-LG.vb[0]*sc,f=H-y+LG.vb[1]*sc,o=[];
    o.push('q '+sc.toFixed(5)+' 0 0 '+(-sc).toFixed(5)+' '+e.toFixed(2)+' '+f.toFixed(2)+' cm');
    o.push(col(c.g)+' rg '+LG.arc+' f');
    o.push(col(c.g)+' rg '+LG.bar+' f');
    o.push(col(c.lf)+' rg '+LG.leaf+' f');
    if(bg)o.push(col(bg)+' RG 3.6 w 1 J '+LG.rib+' S');
    o.push(col(c.eco)+' rg '+LG.eco+' f');o.push(col(c.coco)+' rg '+LG.coco+' f');o.push(col(c.sub)+' rg '+LG.sub+' f');
    o.push('Q');this.s.push(o.join(' '));
  };
  Doc.prototype.logoH=function(wd){return wd*LG.vb[3]/LG.vb[2]};
/*LOGO-END*/
  Doc.prototype.line=function(x1,y1,x2,y2,c,lw){this.s.push(col(c)+' RG '+(lw||.7)+' w '+x1+' '+(H-y1)+' m '+x2+' '+(H-y2)+' l S')};
  Doc.prototype.text=function(s,x,y,size,o){
    o=o||{};var f=o.bold?'F2':'F1',w=tw(s,size,o.bold);
    if(o.right)x=x-w;else if(o.center)x=x-w/2;
    this.s.push('BT /'+f+' '+size+' Tf '+col(o.color||C.carbon)+' rg '+x.toFixed(2)+' '+(H-y).toFixed(2)+' Td ('+enc(s)+') Tj ET');
  };
  // Parte el texto en líneas que quepan en maxW (estimación conservadora)
  function wrap(s,size,maxW,bold){
    var words=String(s).split(/\s+/),lines=[],cur='';
    words.forEach(function(w){
      var t=cur?cur+' '+w:w;
      if(tw(t,size,bold)<=maxW)cur=t;
      else{if(cur)lines.push(cur);cur=w}
    });
    if(cur)lines.push(cur);
    return lines;
  }
  function build(doc){
    var objs=[],content=doc.s.join('\n');
    function add(s){objs.push(s);return objs.length}
    add('<< /Type /Catalog /Pages 2 0 R >>');
    add('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>');
    add('<< /Length '+content.length+' >>\nstream\n'+content+'\nendstream');
    add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    var out='%PDF-1.4\n',off=[];
    objs.forEach(function(o,i){off.push(out.length);out+=(i+1)+' 0 obj\n'+o+'\nendobj\n'});
    var x=out.length;
    out+='xref\n0 '+(objs.length+1)+'\n0000000000 65535 f \n';
    off.forEach(function(n){out+=('0000000000'+n).slice(-10)+' 00000 n \n'});
    out+='trailer\n<< /Size '+(objs.length+1)+' /Root 1 0 R >>\nstartxref\n'+x+'\n%%EOF';
    // content solo usa caracteres <=255 (enc escapa el resto) => bytes = caracteres
    var u=new Uint8Array(out.length);for(var i=0;i<out.length;i++)u[i]=out.charCodeAt(i)&255;
    return new Blob([u],{type:'application/pdf'});
  }
  function money(n){
    var p=(Math.round(n*100)/100).toFixed(2).split('.');
    return 'Q'+p[0].replace(/\B(?=(\d{3})+(?!\d))/g,',')+'.'+p[1];
  }
  function pad(n){return (n<10?'0':'')+n}

  // d: {en, no, fecha, cli:{nom,tel,dep,mun,zon,dir,ref,nota}, items:[{cod,nom,cant,p}], bulto}
  window.geaOrdenPDF=function(d){
    var L=function(es,en){return d.en?en:es};
    var doc=new Doc(),y;
    // Cabecera
    doc.rect(0,0,W,96,C.carbon);
    doc.rect(0,96,W,4,C.brasa);
    doc.logo(M,12,232,'blanco',C.carbon);
    doc.text('GEA Grupo Empresarial Armas · Retalhuleu, Guatemala',M,92,8,{color:[.85,.8,.72]});
    doc.text(L('ORDEN DE PEDIDO / COTIZACIÓN','ORDER / QUOTE'),W-M,40,13,{bold:true,color:C.brasa,right:true});
    doc.text(L('N.º ','No. ')+d.no,W-M,58,11,{bold:true,color:C.crema,right:true});
    doc.text(L('Fecha: ','Date: ')+d.fecha,W-M,74,10,{color:[.85,.8,.72],right:true});
    y=126;
    // Datos del cliente
    doc.text(L('DATOS DEL CLIENTE Y ENTREGA','CUSTOMER AND DELIVERY DETAILS'),M,y,10,{bold:true,color:C.bosque});
    doc.line(M,y+6,W-M,y+6,C.bosque,1);y+=24;
    var c=d.cli||{};
    var rows=[[L('Nombre','Name'),c.nom],[L('Teléfono','Phone'),c.tel],
      [L('Departamento / Municipio','Department / Town'),[c.dep,c.mun].filter(Boolean).join(' / ')],
      [L('Colonia, lotificación, sección o zona','Neighborhood, subdivision, section or zone'),c.zon],
      [L('Calle o avenida y N.º de casa o lote','Street or avenue and house or lot no.'),c.dir],
      [L('Referencia','Landmark'),c.ref]];
    if(c.nit)rows.push([L('NIT para factura','Tax ID (NIT) for invoice'),c.nit]);
    if(c.nota)rows.push([L('Notas','Notes'),c.nota]);
    rows.forEach(function(r){
      if(!r[1])return;
      doc.text(r[0],M,y,8.5,{color:C.gris});
      var ls=wrap(r[1],10.5,W-M-210);
      ls.forEach(function(l,i){doc.text(l,210,y+i*13,10.5,{bold:true})});
      y+=Math.max(1,ls.length)*13+5;
    });
    y+=8;
    // Tabla de productos
    var x1=M,x2=M+78,x3=W-M-190,x4=W-M-110,x5=W-M;
    doc.rect(M,y,W-2*M,24,C.carbon);
    doc.text(L('CÓDIGO','CODE'),x1+8,y+16,9,{bold:true,color:C.crema});
    doc.text(L('DESCRIPCIÓN','DESCRIPTION'),x2,y+16,9,{bold:true,color:C.crema});
    doc.text(L('CANT.','QTY'),x3,y+16,9,{bold:true,color:C.crema,right:true});
    doc.text(L('PRECIO UNIT.','UNIT PRICE'),x4,y+16,9,{bold:true,color:C.crema,right:true});
    doc.text(L('SUBTOTAL','SUBTOTAL'),x5-8,y+16,9,{bold:true,color:C.crema,right:true});
    y+=24;
    var total=0;
    d.items.forEach(function(it,i){
      var sub=it.cant*it.p;total+=sub;
      doc.rect(M,y,W-2*M,28,i%2?C.blanco:C.crema);
      doc.text(it.cod||'',x1+8,y+18,9.5,{color:C.gris});
      doc.text(it.nom,x2,y+18,10.5,{bold:true});
      doc.text(String(it.cant),x3,y+18,10.5,{right:true});
      doc.text(money(it.p),x4,y+18,10.5,{right:true});
      doc.text(money(sub),x5-8,y+18,10.5,{bold:true,right:true});
      y+=28;
    });
    doc.line(M,y,W-M,y,C.carbon,1);
    y+=22;
    // Totales
    var tx=W-M-8;
    doc.text(L('Subtotal productos','Products subtotal'),W-M-190,y,10.5,{color:C.gris});
    doc.text(money(total),tx,y,10.5,{right:true});y+=18;
    doc.text(L('Flete / envío','Shipping'),W-M-190,y,10.5,{color:C.gris});
    doc.text(L('Por confirmar','To be confirmed'),tx,y,10.5,{right:true});y+=10;
    doc.rect(W-M-200,y,200,32,C.carbon);
    doc.text(L('TOTAL ESTIMADO','ESTIMATED TOTAL'),W-M-190,y+21,10,{bold:true,color:C.crema});
    doc.text(money(total),tx,y+22,14,{bold:true,color:C.brasa,right:true});
    var fx=d.fx&&d.fx.r?d.fx.r:7.65;
    doc.text(L('Equivalente aprox. en US$','Approx. equivalent in US$'),W-M-190,y+48,9.5,{color:C.gris});
    doc.text('US$'+(Math.round(total/fx*100)/100).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,','),tx,y+48,10.5,{bold:true,right:true});
    y+=74;
    // Condiciones
    doc.text(L('CONDICIONES','TERMS'),M,y,10,{bold:true,color:C.bosque});
    doc.line(M,y+6,W-M,y+6,C.bosque,1);y+=24;
    var T=[L('Precio a consumidor final.','End-consumer price.')];
    if(d.bulto)T.push(L('Desde 10 bultos de 25 kg el precio baja a Q325 por bulto.','From 10 sacks of 25 kg the price drops to Q325 per sack.'));
    T.push(L('Tipo de cambio de referencia: Q'+fx.toFixed(2)+' por US$1'+(d.fx&&d.fx.d?' ('+d.fx.d+')':'')+'. El monto en dólares es aproximado; el cobro es en quetzales.','Reference exchange rate: Q'+fx.toFixed(2)+' per US$1'+(d.fx&&d.fx.d?' ('+d.fx.d+')':'')+'. USD amounts are approximate; payment is in quetzales.'));
    T.push(L('El flete, la entrega y la forma de pago se coordinan con GEA Carbón antes de concretar el pedido.','Shipping, delivery and payment are arranged with GEA Carbón before the order is confirmed.'));
    T.push(L('Este documento es una orden de pedido o cotización informativa y no constituye una factura. Los precios y la disponibilidad se confirman al momento del pedido.','This document is an informational order or quote and is not an invoice. Prices and availability are confirmed when the order is placed.'));
    T.forEach(function(t){
      wrap(t,9.5,W-2*M-14).forEach(function(l,i){
        if(i===0)doc.text('•',M+2,y,9.5,{color:C.brasa,bold:true});
        doc.text(l,M+14,y,9.5,{color:C.carbon});y+=13});
      y+=3;
    });
    // Pie
    doc.rect(0,H-70,W,70,C.carbon);
    doc.rect(0,H-70,W,3,C.brasa);
    doc.text(L('Para enviar o confirmar este pedido: WhatsApp +502 4279-4894','To send or confirm this order: WhatsApp +502 4279-4894'),M,H-44,10,{bold:true,color:C.crema});
    doc.text('geaecococo.ventas@gmail.com  ·  gea-ecococo.github.io',M,H-28,9.5,{color:[.85,.8,.72]});
    doc.text('ECOCOCO · GEA Carbón',W-M,H-28,9.5,{color:[.85,.8,.72],right:true});
    return build(doc);
  };

  // Número de orden: ECO-AAAAMMDD-HHMM (fecha y hora local de generación)
  window.geaOrdenNo=function(){
    var n=new Date();
    return 'ECO-'+n.getFullYear()+pad(n.getMonth()+1)+pad(n.getDate())+'-'+pad(n.getHours())+pad(n.getMinutes());
  };
  window.geaOrdenFecha=function(en){
    var n=new Date(),m=en?['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']:['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
    return pad(n.getDate())+' '+m[n.getMonth()]+' '+n.getFullYear();
  };

  // Solicitud de factura FEL / proforma. d: {en,no,fecha,emisor:{nom,nit,dir,tel,mail},cli:{tipo,nom,nit,dir,mail,tel,dep,mun,ref,nota},items:[{cod,nom,cant,p}],fx}
  window.geaFacturaPDF=function(d){
    var L=function(es,en){return d.en?en:es};
    var doc=new Doc(),y,e=d.emisor||{},c=d.cli||{};
    doc.rect(0,0,W,96,C.carbon);doc.rect(0,96,W,4,C.brasa);
    doc.logo(M,12,232,'blanco',C.carbon);
    doc.text('GEA Grupo Empresarial Armas · Retalhuleu, Guatemala',M,92,8,{color:[.85,.8,.72]});
    doc.text(L('SOLICITUD DE FACTURA FEL · PROFORMA','FEL INVOICE REQUEST · PROFORMA'),W-M,40,12,{bold:true,color:C.brasa,right:true});
    doc.text(L('N.º ','No. ')+d.no,W-M,58,11,{bold:true,color:C.crema,right:true});
    doc.text(L('Fecha: ','Date: ')+d.fecha,W-M,74,10,{color:[.85,.8,.72],right:true});
    y=124;
    function sec(t){doc.text(t,M,y,10,{bold:true,color:C.bosque});doc.line(M,y+6,W-M,y+6,C.bosque,1);y+=22}
    function row(k,v){if(!v)return;doc.text(k,M,y,8.5,{color:C.gris});var ls=wrap(v,10.5,W-M-210);ls.forEach(function(l,i){doc.text(l,210,y+i*13,10.5,{bold:true})});y+=Math.max(1,ls.length)*13+5}
    sec(L('EMISOR','ISSUER'));
    row(L('Razón social','Company'),e.nom);row(L('NIT del emisor','Issuer tax ID (NIT)'),e.nit);row(L('Ubicación','Location'),e.dir);
    row(L('Contacto','Contact'),[e.tel,e.mail].filter(Boolean).join('  ·  '));
    y+=8;sec(L('DATOS PARA LA FACTURA (RECEPTOR)','INVOICE DETAILS (RECIPIENT)'));
    row(L('Nombre o razón social','Name or company'),c.nom);
    row(L('NIT del cliente','Customer tax ID (NIT)'),c.tipo==='cf'?L('CF (consumidor final)','CF (end consumer)'):c.nit);
    row(L('Dirección fiscal','Tax address'),c.dir);row(L('Correo para recibir la factura','Email to receive the invoice'),c.mail);
    row(L('Teléfono','Phone'),c.tel);row(L('Entrega (departamento / municipio)','Delivery (department / town)'),[c.dep,c.mun].filter(Boolean).join(' / '));
    row(L('Referencia de pedido o pago','Order or payment reference'),c.ref);row(L('Observaciones','Notes'),c.nota);
    y+=8;
    var x1=M,x2=M+78,x3=W-M-190,x4=W-M-110,x5=W-M;
    doc.rect(M,y,W-2*M,24,C.carbon);
    doc.text(L('CÓDIGO','CODE'),x1+8,y+16,9,{bold:true,color:C.crema});doc.text(L('DESCRIPCIÓN','DESCRIPTION'),x2,y+16,9,{bold:true,color:C.crema});
    doc.text(L('CANT.','QTY'),x3,y+16,9,{bold:true,color:C.crema,right:true});doc.text(L('PRECIO UNIT.','UNIT PRICE'),x4,y+16,9,{bold:true,color:C.crema,right:true});
    doc.text('SUBTOTAL',x5-8,y+16,9,{bold:true,color:C.crema,right:true});y+=24;
    var total=0;
    d.items.forEach(function(it,i){var sub=it.cant*it.p;total+=sub;doc.rect(M,y,W-2*M,28,i%2?C.blanco:C.crema);
      doc.text(it.cod||'',x1+8,y+18,9.5,{color:C.gris});doc.text(it.nom,x2,y+18,10.5,{bold:true});doc.text(String(it.cant),x3,y+18,10.5,{right:true});
      doc.text(money(it.p),x4,y+18,10.5,{right:true});doc.text(money(sub),x5-8,y+18,10.5,{bold:true,right:true});y+=28});
    doc.line(M,y,W-M,y,C.carbon,1);y+=20;
    var tx=W-M-8;
    doc.text(L('Flete / envío','Shipping'),W-M-190,y,10.5,{color:C.gris});doc.text(L('Por confirmar','To be confirmed'),tx,y,10.5,{right:true});y+=10;
    doc.rect(W-M-200,y,200,32,C.carbon);doc.text(L('TOTAL ESTIMADO','ESTIMATED TOTAL'),W-M-190,y+21,10,{bold:true,color:C.crema});
    doc.text(money(total),tx,y+22,14,{bold:true,color:C.brasa,right:true});
    var fx=d.fx&&d.fx.r?d.fx.r:7.65;
    if(d.en){doc.text('Approx. equivalent in US$',W-M-190,y+48,9.5,{color:C.gris});doc.text('US$'+(Math.round(total/fx*100)/100).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,','),tx,y+48,10.5,{bold:true,right:true});y+=18}
    y+=56;sec(L('IMPORTANTE','IMPORTANT'));
    var T=[L('Este documento es una proforma informativa con tus datos fiscales y el detalle del pedido. No es la factura.','This document is an informational proforma with your tax details and the order breakdown. It is not the invoice.'),
      L('La factura electrónica FEL se emite al confirmar el pedido y el pago, y se envía al correo indicado. El desglose de impuestos aparece en la factura.','The FEL electronic invoice is issued once the order and payment are confirmed, and is sent to the email provided. The tax breakdown appears on the invoice.'),
      L('Revisa que tu nombre y NIT coincidan con tu registro tributario: una vez emitida, la factura no puede modificarse.','Check that your name and NIT match your tax registration: once issued, the invoice cannot be edited.'),
      L('Precios en quetzales; el flete, la entrega y la forma de pago se coordinan con GEA Carbón antes de concretar el pedido.','Prices in quetzales; shipping, delivery and payment are arranged with GEA Carbón before the order is final.')];
    if(d.en)T.push('Reference exchange rate: Q'+fx.toFixed(2)+' per US$1'+(d.fx&&d.fx.d?' ('+d.fx.d+')':'')+'. The US$ amount is approximate.');
    T.forEach(function(t){wrap(t,9.5,W-2*M-14).forEach(function(l,i){if(i===0)doc.text('•',M+2,y,9.5,{color:C.brasa,bold:true});doc.text(l,M+14,y,9.5,{color:C.carbon});y+=13});y+=3});
    doc.rect(0,H-70,W,70,C.carbon);doc.rect(0,H-70,W,3,C.brasa);
    doc.text(L('Para enviar esta solicitud: WhatsApp +502 4279-4894','To send this request: WhatsApp +502 4279-4894'),M,H-44,10,{bold:true,color:C.crema});
    doc.text('geaecococo.ventas@gmail.com  ·  gea-ecococo.github.io',M,H-28,9.5,{color:[.85,.8,.72]});
    doc.text('ECOCOCO · GEA Carbón',W-M,H-28,9.5,{color:[.85,.8,.72],right:true});
    return build(doc);
  };
  window.geaFacturaNo=function(){var n=new Date();return 'PF-'+n.getFullYear()+pad(n.getMonth()+1)+pad(n.getDate())+'-'+pad(n.getHours())+pad(n.getMinutes())+pad(n.getSeconds())};
  /* ---- GEA Consultora: cotización del paquete (varias páginas, sin servidor) ---- */
  function buildN(docs){
    var objs=[];function add(x){objs.push(x);return objs.length}
    var n=docs.length,kids=[];for(var i=0;i<n;i++)kids.push((3+i*2)+' 0 R');
    add('<< /Type /Catalog /Pages 2 0 R >>');
    add('<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+n+' >>');
    var fo=3+n*2;
    docs.forEach(function(d,i){
      var c=d.s.join('\n');
      add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Contents '+(4+i*2)+' 0 R /Resources << /Font << /F1 '+fo+' 0 R /F2 '+(fo+1)+' 0 R >> >> >>');
      add('<< /Length '+c.length+' >>\nstream\n'+c+'\nendstream');
    });
    add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    var out='%PDF-1.4\n',off=[];
    objs.forEach(function(o,i){off.push(out.length);out+=(i+1)+' 0 obj\n'+o+'\nendobj\n'});
    var x=out.length;out+='xref\n0 '+(objs.length+1)+'\n0000000000 65535 f \n';
    off.forEach(function(q){out+=('0000000000'+q).slice(-10)+' 00000 n \n'});
    out+='trailer\n<< /Size '+(objs.length+1)+' /Root 1 0 R >>\nstartxref\n'+x+'\n%%EOF';
    var u=new Uint8Array(out.length);for(var i=0;i<out.length;i++)u[i]=out.charCodeAt(i)&255;
    return new Blob([u],{type:'application/pdf'});
  }
  var CC={nv:[.039,.165,.247],az:[.145,.522,.773],cy:[.298,.765,1],cr:[.953,.914,.824],bg:[.933,.957,.973],gr:[.235,.353,.431],bl:[1,1,1]};
  function poly(doc,pts,fill){var o=[];pts.forEach(function(p,i){o.push(p[0].toFixed(2)+' '+(H-p[1]).toFixed(2)+(i?' l':' m'))});doc.s.push(col(fill)+' rg '+o.join(' ')+' h f')}
  function escudo(doc,x,y,k){ // escudo simple de GEA Consultora en vectores
    function P(a){return a.map(function(p){return [x+p[0]*k,y+p[1]*k]})}
    poly(doc,P([[0,6],[22,0],[44,6],[44,30],[22,54],[0,30]]),CC.cr);
    poly(doc,P([[4,9],[22,4],[40,9],[40,28],[22,48],[4,28]]),CC.nv);
    poly(doc,P([[12,36],[16,36],[16,20],[12,20]]),CC.cr);poly(doc,P([[20,40],[24,40],[24,14],[20,14]]),CC.cr);poly(doc,P([[28,36],[32,36],[32,24],[28,24]]),CC.cr);
  }
  // d: {en,no,fecha,items:[{t,pr,inc}],tot:[[etiqueta,monto]],fx:{r,d}}
  window.geaCotizacionPDF=function(d){
    var L=function(es,en){return d.en?en:es},pages=[],doc,y,fx=d.fx&&d.fx.r?d.fx.r:7.65;
    function pie(){
      doc.rect(0,H-46,W,46,CC.nv);doc.rect(0,H-46,W,3,CC.az);
      doc.text(L('Para confirmar tu cotización: WhatsApp +502 4279-4894','To confirm your quote: WhatsApp +502 4279-4894'),M,H-26,9.5,{bold:true,color:CC.cr});
      doc.text('geaecococo.ventas@gmail.com  ·  gea-ecococo.github.io',W-M,H-26,9,{color:[.78,.86,.92],right:true});
      doc.text('GEA Consultora · GEA Grupo Empresarial Armas · Retalhuleu, Guatemala',M,H-12,7.5,{color:[.6,.72,.8]});
    }
    function nueva(primera){
      doc=new Doc();pages.push(doc);
      if(primera){
        doc.rect(0,0,W,104,CC.nv);doc.rect(0,104,W,4,CC.az);escudo(doc,M,20,1.25);
        doc.text('GEA',M+66,60,34,{bold:true,color:CC.cr});doc.text('C O N S U L T O R A',M+68,76,8.5,{bold:true,color:CC.cy});
        doc.text(L('COTIZACIÓN DE SERVICIOS DIGITALES','DIGITAL SERVICES QUOTE'),W-M,40,12.5,{bold:true,color:CC.cy,right:true});
        doc.text(L('N.º ','No. ')+d.no,W-M,58,11,{bold:true,color:CC.cr,right:true});
        doc.text(L('Fecha: ','Date: ')+d.fecha+'   ·   '+L('Vigencia: 15 días','Valid for 15 days'),W-M,76,9.5,{color:[.78,.86,.92],right:true});
        doc.text('Estrategia · Tecnología · Desarrollo',W-M,92,8,{color:[.6,.72,.8],right:true});
        y=134;
      }else{
        doc.rect(0,0,W,46,CC.nv);doc.rect(0,46,W,3,CC.az);
        doc.text('GEA Consultora',M,29,13,{bold:true,color:CC.cr});
        doc.text(L('Cotización ','Quote ')+d.no+L(' (continuación)',' (continued)'),W-M,29,9.5,{color:CC.cy,right:true});
        y=74;
      }
      pie();
    }
    function cab(){
      doc.rect(M,y,W-2*M,22,CC.nv);
      doc.text(L('SERVICIO','SERVICE'),M+10,y+15,9,{bold:true,color:CC.cr});
      doc.text(L('PRECIO DE REFERENCIA','REFERENCE PRICE'),W-M-10,y+15,9,{bold:true,color:CC.cr,right:true});
      y+=22;
    }
    nueva(true);
    doc.text(L('SERVICIOS ELEGIDOS','SELECTED SERVICES'),M,y,10,{bold:true,color:CC.az});doc.line(M,y+6,W-M,y+6,CC.az,1);y+=20;
    cab();
    d.items.forEach(function(it,i){
      var ls=wrap(it.t,10.5,W-2*M-230,true),h=Math.max(26,ls.length*13+12);
      if(y+h>H-70){nueva(false);cab()}
      doc.rect(M,y,W-2*M,h,i%2?CC.bl:CC.bg);
      ls.forEach(function(l,j){doc.text(l,M+10,y+17+j*13,10.5,{bold:true})});
      doc.text(it.pr,W-M-10,y+17,9.5,{right:true,color:it.inc?CC.gr:CC.nv,bold:!it.inc});
      y+=h;
    });
    doc.line(M,y,W-M,y,CC.nv,1);y+=24;
    var nT=d.tot.length,hT=34+nT*20+26;
    if(y+hT+140>H-60){nueva(false)}
    doc.rect(W-M-300,y,300,hT,CC.nv);
    doc.text(L('TOTAL ESTIMADO','ESTIMATED TOTAL'),W-M-288,y+22,10,{bold:true,color:CC.cy});
    d.tot.forEach(function(r,i){
      doc.text(r[0],W-M-288,y+44+i*20,10,{color:CC.cr});
      doc.text(r[1],W-M-12,y+44+i*20,11,{bold:true,color:CC.cr,right:true});
    });
    doc.text(L('Tipo de cambio de referencia: Q'+fx.toFixed(2)+' por US$1','Reference exchange rate: Q'+fx.toFixed(2)+' per US$1'),W-M-288,y+hT-10,7.5,{color:[.6,.72,.8]});
    y+=hT+26;
    doc.text(L('CONDICIONES','TERMS'),M,y,10,{bold:true,color:CC.az});doc.line(M,y+6,W-M,y+6,CC.az,1);y+=22;
    var T=[L('Los precios son de referencia, en quetzales. El monto en dólares es aproximado; el cobro es en quetzales.','Prices are for reference, in quetzales. The US dollar amount is approximate; payment is in quetzales.'),
      L('El precio final se confirma por escrito después de una conversación sobre el alcance de tu proyecto.','The final price is confirmed in writing after a conversation about your project scope.'),
      L('Esta cotización informativa tiene una vigencia de 15 días desde su fecha.','This informational quote is valid for 15 days from its date.'),
      L('Dominio, alojamiento y servicios de terceros se informan aparte cuando aplican. Factura electrónica FEL.','Domain, hosting and third-party services are quoted separately when they apply. FEL electronic invoice.'),
      L('Términos de servicio y privacidad en gea-ecococo.github.io/consultora-terminos.html','Terms of service and privacy at gea-ecococo.github.io/en/consultora-terminos.html')];
    T.forEach(function(t){wrap(t,9,W-2*M-14).forEach(function(l,i){if(y>H-70){nueva(false)}if(i===0)doc.text('•',M+2,y,9,{bold:true,color:CC.az});doc.text(l,M+14,y,9,{color:CC.nv});y+=12.5});y+=3});
    return buildN(pages);
  };
  window.geaCotizacionNo=function(){var n=new Date();return 'COT-'+n.getFullYear()+pad(n.getMonth()+1)+pad(n.getDate())+'-'+pad(n.getHours())+pad(n.getMinutes())};
})();
