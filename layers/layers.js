var wms_layers = [];

var format__0 = new ol.format.GeoJSON();
var features__0 = format__0.readFeatures(json__0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__0.addFeatures(features__0);
var lyr__0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__0, 
                style: style__0,
                popuplayertitle: 'Структура сельскохозяйственных культур',
                interactive: true,
                title: '<img src="styles/legend/_0.png" /> Структура сельскохозяйственных культур'
            });

        var lyr_OpenStreetMap_1 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format__2 = new ol.format.GeoJSON();
var features__2 = format__2.readFeatures(json__2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__2.addFeatures(features__2);
var lyr__2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__2, 
                style: style__2,
                popuplayertitle: 'Сельскохозяйственные культуры',
                interactive: true,
    title: 'Сельскохозяйственные культуры<br />\
    <img src="styles/legend/_2_0.png" /> Озимая пшеница<br />\
    <img src="styles/legend/_2_1.png" /> Яровая пшеница<br />\
    <img src="styles/legend/_2_2.png" /> Сафлор<br />\
    <img src="styles/legend/_2_3.png" /> Люцерна<br />\
    <img src="styles/legend/_2_4.png" /> Пар<br />' });
var format__3 = new ol.format.GeoJSON();
var features__3 = format__3.readFeatures(json__3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__3.addFeatures(features__3);
var lyr__3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__3, 
                style: style__3,
                popuplayertitle: 'Сельские округа',
                interactive: true,
                title: '<img src="styles/legend/_3.png" /> Сельские округа'
            });
var format__4 = new ol.format.GeoJSON();
var features__4 = format__4.readFeatures(json__4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__4.addFeatures(features__4);
var lyr__4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__4, 
                style: style__4,
                popuplayertitle: 'Населённые пункты',
                interactive: true,
                title: '<img src="styles/legend/_4.png" /> Населённые пункты'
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
                popuplayertitle: 'Реки',
                interactive: true,
                title: '<img src="styles/legend/_5.png" /> Реки'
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
                popuplayertitle: 'Границы сельских округов',
                interactive: true,
                title: '<img src="styles/legend/_6.png" /> Границы сельских округов'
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
                popuplayertitle: 'Граница Казыгуртского района',
                interactive: false,
                title: '<img src="styles/legend/_7.png" /> Граница Казыгуртского района'
            });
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
                popuplayertitle: 'Государственная граница',
                interactive: true,
                title: '<img src="styles/legend/_8.png" /> Государственная граница'
            });

lyr__0.setVisible(true);lyr_OpenStreetMap_1.setVisible(true);lyr__2.setVisible(true);lyr__3.setVisible(true);lyr__4.setVisible(true);lyr__5.setVisible(true);lyr__6.setVisible(true);lyr__7.setVisible(true);lyr__8.setVisible(true);
var layersList = [lyr__0,lyr_OpenStreetMap_1,lyr__2,lyr__3,lyr__4,lyr__5,lyr__6,lyr__7,lyr__8];
lyr__0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Join_Count': 'Join_Count', 'TARGET_FID': 'TARGET_FID', 'Id': 'Id', 'Назва': 'Назва', 'CADNUMBER': 'CADNUMBER', 'AREA_GIS_H': 'AREA_GIS_H', 'TypeOfCult': 'TypeOfCult', 'Destrict': 'Destrict', 'adm_center': 'adm_center', 'ndvi_20260': 'ndvi_20260', 'ndvi_20261': 'ndvi_20261', 'ndvi_20262': 'ndvi_20262', 'ndvi_0428': 'ndvi_0428', 'ndvi_0505': 'ndvi_0505', 'ndvi_0513': 'ndvi_0513', 'ndvi_0530': 'ndvi_0530', 'ndvi_0602': 'ndvi_0602', 'ndvi_0607': 'ndvi_0607', 'ndvi_0704': 'ndvi_0704', 'srs_test': 'srs_test', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'OBJECTID_1': 'OBJECTID_1', 'adm_cent_1': 'adm_cent_1', 'C0': 'C0', 'C1': 'C1', 'C2': 'C2', 'C3': 'C3', 'C4': 'C4', 'C5': 'C5', 'Total': 'Total', 'p0': 'p0', 'p1': 'p1', 'p3': 'p3', 'p4': 'p4', 'p5': 'p5', 'p2': 'p2', 'auxiliary_storage_diagram_positionx': 'auxiliary_storage_diagram_positionx', 'auxiliary_storage_diagram_positiony': 'auxiliary_storage_diagram_positiony', });
lyr__2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'CADNUMBER': 'CADNUMBER', 'AREA_HA': 'Area', 'CULTURE': 'Culture', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Destrict': 'Destrict', 'adm_center': 'adm_center', 'ndvi_20260': 'ndvi_20260', 'ndvi_20261': 'ndvi_20261', 'ndvi_20262': 'ndvi_20262', 'ndvi_0428': 'NDVI (28.04)', 'ndvi_0505': 'NDVI (05.05)', 'ndvi_0513': 'NDVI (13.05)', 'ndvi_0530': 'NDVI (30.05)', 'ndvi_0602': 'NDVI (02.06)', 'ndvi_0607': 'NDVI (07.06)', 'ndvi_0704': 'NDVI (04.07)', 'srs_test': 'srs_test', });
lyr__3.set('fieldAliases', {'Id': 'Id', 'Назва': 'Назва', });
lyr__4.set('fieldAliases', {'name': 'name', 'auxiliary_storage_labeling_positionx': 'auxiliary_storage_labeling_positionx', 'auxiliary_storage_labeling_positiony': 'auxiliary_storage_labeling_positiony', 'auxiliary_storage_labeling_lineanchorpercent': 'auxiliary_storage_labeling_lineanchorpercent', 'auxiliary_storage_labeling_lineanchorclipping': 'auxiliary_storage_labeling_lineanchorclipping', 'auxiliary_storage_labeling_lineanchortype': 'auxiliary_storage_labeling_lineanchortype', 'auxiliary_storage_labeling_lineanchortextpoint': 'auxiliary_storage_labeling_lineanchortextpoint', });
lyr__5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'name': 'name', 'name_ru': 'name_ru', 'waterway': 'waterway', 'Shape_Leng': 'Shape_Leng', });
lyr__6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'LEFT_FID': 'LEFT_FID', 'RIGHT_FID': 'RIGHT_FID', 'Shape_Leng': 'Shape_Leng', });
lyr__7.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'LEFT_FID': 'LEFT_FID', 'RIGHT_FID': 'RIGHT_FID', 'Shape_Leng': 'Shape_Leng', });
lyr__8.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'LEFT_FID': 'LEFT_FID', 'RIGHT_FID': 'RIGHT_FID', 'Shape_Leng': 'Shape_Leng', });
lyr__0.set('fieldImages', {'OBJECTID': 'TextEdit', 'Join_Count': 'TextEdit', 'TARGET_FID': 'TextEdit', 'Id': 'TextEdit', 'Назва': 'TextEdit', 'CADNUMBER': 'TextEdit', 'AREA_GIS_H': 'TextEdit', 'TypeOfCult': 'TextEdit', 'Destrict': 'TextEdit', 'adm_center': 'TextEdit', 'ndvi_20260': 'TextEdit', 'ndvi_20261': 'TextEdit', 'ndvi_20262': 'TextEdit', 'ndvi_0428': 'TextEdit', 'ndvi_0505': 'TextEdit', 'ndvi_0513': 'TextEdit', 'ndvi_0530': 'TextEdit', 'ndvi_0602': 'TextEdit', 'ndvi_0607': 'TextEdit', 'ndvi_0704': 'TextEdit', 'srs_test': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'OBJECTID_1': 'Range', 'adm_cent_1': 'TextEdit', 'C0': 'TextEdit', 'C1': 'TextEdit', 'C2': 'TextEdit', 'C3': 'TextEdit', 'C4': 'TextEdit', 'C5': 'TextEdit', 'Total': 'TextEdit', 'p0': 'TextEdit', 'p1': 'TextEdit', 'p3': 'TextEdit', 'p4': 'TextEdit', 'p5': 'TextEdit', 'p2': 'TextEdit', 'auxiliary_storage_diagram_positionx': 'TextEdit', 'auxiliary_storage_diagram_positiony': 'TextEdit', });
lyr__2.set('fieldImages', {'OBJECTID': 'TextEdit', 'CADNUMBER': 'TextEdit', 'AREA_HA': 'TextEdit', 'CULTURE': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Destrict': 'TextEdit', 'adm_center': 'TextEdit', 'ndvi_20260': 'TextEdit', 'ndvi_20261': 'TextEdit', 'ndvi_20262': 'TextEdit', 'ndvi_0428': 'TextEdit', 'ndvi_0505': 'TextEdit', 'ndvi_0513': 'TextEdit', 'ndvi_0530': 'TextEdit', 'ndvi_0602': 'TextEdit', 'ndvi_0607': 'TextEdit', 'ndvi_0704': 'TextEdit', 'srs_test': 'TextEdit', });
lyr__3.set('fieldImages', {'Id': 'Range', 'Назва': 'TextEdit', });
lyr__4.set('fieldImages', {'name': 'TextEdit', 'auxiliary_storage_labeling_positionx': 'Hidden', 'auxiliary_storage_labeling_positiony': 'Hidden', 'auxiliary_storage_labeling_lineanchorpercent': 'TextEdit', 'auxiliary_storage_labeling_lineanchorclipping': 'TextEdit', 'auxiliary_storage_labeling_lineanchortype': 'TextEdit', 'auxiliary_storage_labeling_lineanchortextpoint': 'TextEdit', });
lyr__5.set('fieldImages', {'OBJECTID': 'TextEdit', 'name': 'TextEdit', 'name_ru': 'TextEdit', 'waterway': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr__6.set('fieldImages', {'OBJECTID': 'TextEdit', 'LEFT_FID': 'TextEdit', 'RIGHT_FID': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr__7.set('fieldImages', {'OBJECTID': 'TextEdit', 'LEFT_FID': 'TextEdit', 'RIGHT_FID': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr__8.set('fieldImages', {'OBJECTID': 'TextEdit', 'LEFT_FID': 'TextEdit', 'RIGHT_FID': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr__0.set('fieldLabels', {'OBJECTID': 'no label', 'Join_Count': 'hidden field', 'TARGET_FID': 'no label', 'Id': 'no label', 'Назва': 'no label', 'CADNUMBER': 'no label', 'AREA_GIS_H': 'no label', 'TypeOfCult': 'inline label - always visible', 'Destrict': 'no label', 'adm_center': 'no label', 'ndvi_20260': 'no label', 'ndvi_20261': 'no label', 'ndvi_20262': 'no label', 'ndvi_0428': 'no label', 'ndvi_0505': 'no label', 'ndvi_0513': 'no label', 'ndvi_0530': 'no label', 'ndvi_0602': 'no label', 'ndvi_0607': 'no label', 'ndvi_0704': 'no label', 'srs_test': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'OBJECTID_1': 'no label', 'adm_cent_1': 'no label', 'C0': 'no label', 'C1': 'no label', 'C2': 'no label', 'C3': 'no label', 'C4': 'no label', 'C5': 'no label', 'Total': 'no label', 'p0': 'no label', 'p1': 'inline label - always visible', 'p3': 'inline label - always visible', 'p4': 'inline label - always visible', 'p5': 'inline label - always visible', 'p2': 'inline label - always visible', 'auxiliary_storage_diagram_positionx': 'no label', 'auxiliary_storage_diagram_positiony': 'no label', });
lyr__2.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'CADNUMBER': 'inline label - always visible', 'AREA_HA': 'inline label - always visible', 'CULTURE': 'inline label - always visible', 'Shape_Leng': 'hidden field', 'Shape_Area': 'hidden field', 'Destrict': 'no label', 'adm_center': 'hidden field', 'ndvi_20260': 'hidden field', 'ndvi_20261': 'hidden field', 'ndvi_20262': 'hidden field', 'ndvi_0428': 'inline label - always visible', 'ndvi_0505': 'inline label - always visible', 'ndvi_0513': 'inline label - always visible', 'ndvi_0530': 'inline label - always visible', 'ndvi_0602': 'inline label - always visible', 'ndvi_0607': 'inline label - always visible', 'ndvi_0704': 'inline label - always visible', 'srs_test': 'no label', });
lyr__3.set('fieldLabels', {'Id': 'no label', 'Назва': 'inline label - visible with data', });
lyr__4.set('fieldLabels', {'name': 'inline label - always visible', 'auxiliary_storage_labeling_lineanchorpercent': 'no label', 'auxiliary_storage_labeling_lineanchorclipping': 'no label', 'auxiliary_storage_labeling_lineanchortype': 'no label', 'auxiliary_storage_labeling_lineanchortextpoint': 'no label', });
lyr__5.set('fieldLabels', {'OBJECTID': 'no label', 'name': 'no label', 'name_ru': 'no label', 'waterway': 'no label', 'Shape_Leng': 'no label', });
lyr__6.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'LEFT_FID': 'no label', 'RIGHT_FID': 'no label', 'Shape_Leng': 'no label', });
lyr__7.set('fieldLabels', {'OBJECTID': 'no label', 'LEFT_FID': 'no label', 'RIGHT_FID': 'no label', 'Shape_Leng': 'no label', });
lyr__8.set('fieldLabels', {'OBJECTID': 'no label', 'LEFT_FID': 'no label', 'RIGHT_FID': 'no label', 'Shape_Leng': 'no label', });
lyr__8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});