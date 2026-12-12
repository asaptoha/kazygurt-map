var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var lyr__1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Абсолютная высота, м<br />\
    <img src="styles/legend/_1_0.png" /> 315 – 500<br />\
    <img src="styles/legend/_1_1.png" /> 500 – 700<br />\
    <img src="styles/legend/_1_2.png" /> 700 – 1 000<br />\
    <img src="styles/legend/_1_3.png" /> 1 000 – 1 500<br />\
    <img src="styles/legend/_1_4.png" /> 1 500 – 2 000<br />\
    <img src="styles/legend/_1_5.png" /> 2 000 – 2 500<br />\
    <img src="styles/legend/_1_6.png" /> 2 500 – 3 000<br />\
    <img src="styles/legend/_1_7.png" /> 3 000 – 3 596<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [7661233.817003, 5092508.406730, 7830167.895982, 5195603.289955]
        })
    });
var lyr__2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Угол наклона, градусы<br />\
    <img src="styles/legend/_2_0.png" /> 0 – 3° (равнина)<br />\
    <img src="styles/legend/_2_1.png" /> 3 – 8°<br />\
    <img src="styles/legend/_2_2.png" /> 8 – 15°<br />\
    <img src="styles/legend/_2_3.png" /> 15 – 25°<br />\
    <img src="styles/legend/_2_4.png" /> 25 – 35°<br />\
    <img src="styles/legend/_2_5.png" /> более 35°<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [7661233.817003, 5092508.406730, 7830167.895982, 5195603.289955]
        })
    });
var lyr_NDVI2026_3 = new ol.layer.Image({
        opacity: 1,
        
    title: 'NDVI (апрель–июнь 2026)<br />\
    <img src="styles/legend/NDVI2026_3_0.png" /> < 0,10 (нет растительности)<br />\
    <img src="styles/legend/NDVI2026_3_1.png" /> 0,10 – 0,20<br />\
    <img src="styles/legend/NDVI2026_3_2.png" /> 0,20 – 0,35<br />\
    <img src="styles/legend/NDVI2026_3_3.png" /> 0,35 – 0,50<br />\
    <img src="styles/legend/NDVI2026_3_4.png" /> 0,50 – 0,65<br />\
    <img src="styles/legend/NDVI2026_3_5.png" /> > 0,65 (густая растительность)<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/NDVI2026_3.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [7661155.464949, 5092449.596910, 7830248.386765, 5195690.940898]
        })
    });
var lyr__4 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Сельхозугодья<br />\
    <img src="styles/legend/_4_0.png" /> Орошаемые земли<br />\
    <img src="styles/legend/_4_1.png" /> Пашня богарная<br />\
    <img src="styles/legend/_4_2.png" /> Залежь, пар<br />\
    <img src="styles/legend/_4_3.png" /> Сенокосы<br />\
    <img src="styles/legend/_4_4.png" /> Пастбища<br />\
    <img src="styles/legend/_4_5.png" /> Застройка<br />\
    <img src="styles/legend/_4_6.png" /> Водные объекты<br />\
    <img src="styles/legend/_4_7.png" /> Неудобья<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/_4.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [7658576.990594, 5089709.019232, 7833023.621989, 5198420.215703]
        })
    });
var format__5 = new ol.format.GeoJSON();
var features__5 = format__5.readFeatures(json__5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__5.addFeatures(features__5);
var lyr__5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__5, 
                style: style__5,
                popuplayertitle: 'Граница с.о.',
                interactive: true,
                title: '<img src="styles/legend/_5.png" /> Граница с.о.'
            });
var format__6 = new ol.format.GeoJSON();
var features__6 = format__6.readFeatures(json__6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__6.addFeatures(features__6);
var lyr__6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__6, 
                style: style__6,
                popuplayertitle: 'Реки',
                interactive: true,
                title: '<img src="styles/legend/_6.png" /> Реки'
            });
var format__7 = new ol.format.GeoJSON();
var features__7 = format__7.readFeatures(json__7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__7.addFeatures(features__7);
var lyr__7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__7, 
                style: style__7,
                popuplayertitle: 'Населенные пункты',
                interactive: true,
    title: 'Населенные пункты<br />\
    <img src="styles/legend/_7_0.png" /> Адм. центр<br />\
    <img src="styles/legend/_7_1.png" /> Насел. пункт<br />' });
var format__8 = new ol.format.GeoJSON();
var features__8 = format__8.readFeatures(json__8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__8.addFeatures(features__8);
var lyr__8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__8, 
                style: style__8,
                popuplayertitle: 'Граница района',
                interactive: false,
                title: '<img src="styles/legend/_8.png" /> Граница района'
            });
var format__9 = new ol.format.GeoJSON();
var features__9 = format__9.readFeatures(json__9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__9.addFeatures(features__9);
var lyr__9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__9, 
                style: style__9,
                popuplayertitle: 'Граница РК',
                interactive: false,
                title: '<img src="styles/legend/_9.png" /> Граница РК'
            });
var group_ = new ol.layer.Group({
                                layers: [lyr__1,lyr__2,lyr_NDVI2026_3,lyr__4,],
                                fold: 'open',
                                title: 'Растры'});
var group_ = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Подложки'});

lyr_OpenStreetMap_0.setVisible(true);lyr__1.setVisible(false);lyr__2.setVisible(false);lyr_NDVI2026_3.setVisible(false);lyr__4.setVisible(true);lyr__5.setVisible(true);lyr__6.setVisible(true);lyr__7.setVisible(true);lyr__8.setVisible(true);lyr__9.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,group_,lyr__5,lyr__6,lyr__7,lyr__8,lyr__9];
lyr__5.set('fieldAliases', {'fid': 'fid', 'name': 'name', 'area_km2': 'area_km2', 'tip': 'tip', 'h_min': 'h_min', 'h_max': 'h_max', 'h_sred': 'h_sred', 'uklon_sr': 'uklon_sr', 'ndvi_vesn': 'ndvi_vesn', 'ndvi_leto': 'ndvi_leto', 'ga_orosh': 'ga_orosh', 'ga_bogar': 'ga_bogar', 'ga_zalezh': 'ga_zalezh', 'ga_senok': 'ga_senok', 'ga_pastb': 'ga_pastb', 'ga_selhoz': 'ga_selhoz', 'pr_orosh': 'pr_orosh', 'pr_bogar': 'pr_bogar', 'pr_zalezh': 'pr_zalezh', 'pr_senok': 'pr_senok', 'pr_pastb': 'pr_pastb', 'dolya_sh': 'dolya_sh', });
lyr__6.set('fieldAliases', {'fid': 'fid', 'name': 'name', 'dlina_km': 'dlina_km', });
lyr__7.set('fieldAliases', {'fid': 'fid', 'name': 'name', 'name_kz': 'name_kz', 'ploshad_ga': 'ploshad_ga', 'okrug': 'okrug', 'adm_centr': 'adm_centr', });
lyr__8.set('fieldAliases', {'fid': 'fid', 'name': 'name', 'area_km2': 'area_km2', });
lyr__9.set('fieldAliases', {'fid': 'fid', 'name': 'name', });
lyr__5.set('fieldImages', {'fid': 'TextEdit', 'name': 'TextEdit', 'area_km2': 'TextEdit', 'tip': '', 'h_min': '', 'h_max': '', 'h_sred': '', 'uklon_sr': '', 'ndvi_vesn': '', 'ndvi_leto': '', 'ga_orosh': '', 'ga_bogar': '', 'ga_zalezh': '', 'ga_senok': '', 'ga_pastb': '', 'ga_selhoz': '', 'pr_orosh': '', 'pr_bogar': '', 'pr_zalezh': '', 'pr_senok': '', 'pr_pastb': '', 'dolya_sh': '', });
lyr__6.set('fieldImages', {'fid': 'TextEdit', 'name': 'TextEdit', 'dlina_km': 'TextEdit', });
lyr__7.set('fieldImages', {'fid': 'TextEdit', 'name': 'TextEdit', 'name_kz': '', 'ploshad_ga': '', 'okrug': '', 'adm_centr': '', });
lyr__8.set('fieldImages', {'fid': '', 'name': '', 'area_km2': '', });
lyr__9.set('fieldImages', {'fid': '', 'name': '', });
lyr__5.set('fieldLabels', {'fid': 'hidden field', 'name': 'inline label - visible with data', 'area_km2': 'inline label - visible with data', 'tip': 'inline label - visible with data', 'h_min': 'inline label - visible with data', 'h_max': 'inline label - visible with data', 'h_sred': 'inline label - visible with data', 'uklon_sr': 'inline label - visible with data', 'ndvi_vesn': 'inline label - visible with data', 'ndvi_leto': 'inline label - visible with data', 'ga_orosh': 'inline label - visible with data', 'ga_bogar': 'inline label - visible with data', 'ga_zalezh': 'inline label - visible with data', 'ga_senok': 'inline label - visible with data', 'ga_pastb': 'inline label - visible with data', 'ga_selhoz': 'inline label - visible with data', 'pr_orosh': 'inline label - visible with data', 'pr_bogar': 'inline label - visible with data', 'pr_zalezh': 'inline label - visible with data', 'pr_senok': 'inline label - visible with data', 'pr_pastb': 'inline label - visible with data', 'dolya_sh': 'inline label - visible with data', });
lyr__6.set('fieldLabels', {'fid': 'inline label - visible with data', 'name': 'inline label - visible with data', 'dlina_km': 'inline label - visible with data', });
lyr__7.set('fieldLabels', {'fid': 'hidden field', 'name': 'inline label - visible with data', 'name_kz': 'inline label - visible with data', 'ploshad_ga': 'inline label - visible with data', 'okrug': 'inline label - visible with data', 'adm_centr': 'hidden field', });
lyr__8.set('fieldLabels', {'fid': 'inline label - visible with data', 'name': 'inline label - visible with data', 'area_km2': 'inline label - visible with data', });
lyr__9.set('fieldLabels', {'fid': 'inline label - visible with data', 'name': 'inline label - visible with data', });
lyr__9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});