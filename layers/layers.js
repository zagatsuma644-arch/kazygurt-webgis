var wms_layers = [];

var format_selhoz_kultury_0 = new ol.format.GeoJSON();
var features_selhoz_kultury_0 = format_selhoz_kultury_0.readFeatures(json_selhoz_kultury_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_selhoz_kultury_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_selhoz_kultury_0.addFeatures(features_selhoz_kultury_0);
var lyr_selhoz_kultury_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_selhoz_kultury_0, 
                style: style_selhoz_kultury_0,
                popuplayertitle: 'selhoz_kultury',
                interactive: true,
    title: 'selhoz_kultury<br />\
    <img src="styles/legend/selhoz_kultury_0_0.png" /> 1<br />\
    <img src="styles/legend/selhoz_kultury_0_1.png" /> 2<br />\
    <img src="styles/legend/selhoz_kultury_0_2.png" /> 3<br />\
    <img src="styles/legend/selhoz_kultury_0_3.png" /> 4<br />\
    <img src="styles/legend/selhoz_kultury_0_4.png" /> 5<br />' });
var format_adm_1 = new ol.format.GeoJSON();
var features_adm_1 = format_adm_1.readFeatures(json_adm_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_adm_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_adm_1.addFeatures(features_adm_1);
var lyr_adm_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_adm_1, 
                style: style_adm_1,
                popuplayertitle: 'adm',
                interactive: true,
                title: '<img src="styles/legend/adm_1.png" /> adm'
            });
var format_nas_punkty_2 = new ol.format.GeoJSON();
var features_nas_punkty_2 = format_nas_punkty_2.readFeatures(json_nas_punkty_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_nas_punkty_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_nas_punkty_2.addFeatures(features_nas_punkty_2);
var lyr_nas_punkty_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_nas_punkty_2, 
                style: style_nas_punkty_2,
                popuplayertitle: 'nas_punkty',
                interactive: true,
                title: '<img src="styles/legend/nas_punkty_2.png" /> nas_punkty'
            });
var format_reki_3 = new ol.format.GeoJSON();
var features_reki_3 = format_reki_3.readFeatures(json_reki_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_reki_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_reki_3.addFeatures(features_reki_3);
var lyr_reki_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_reki_3, 
                style: style_reki_3,
                popuplayertitle: 'reki',
                interactive: true,
                title: '<img src="styles/legend/reki_3.png" /> reki'
            });
var format_sel_okruga_4 = new ol.format.GeoJSON();
var features_sel_okruga_4 = format_sel_okruga_4.readFeatures(json_sel_okruga_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sel_okruga_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sel_okruga_4.addFeatures(features_sel_okruga_4);
var lyr_sel_okruga_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sel_okruga_4, 
                style: style_sel_okruga_4,
                popuplayertitle: 'sel_okruga',
                interactive: true,
                title: '<img src="styles/legend/sel_okruga_4.png" /> sel_okruga'
            });
var format_granitsa_raiona_5 = new ol.format.GeoJSON();
var features_granitsa_raiona_5 = format_granitsa_raiona_5.readFeatures(json_granitsa_raiona_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_granitsa_raiona_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_granitsa_raiona_5.addFeatures(features_granitsa_raiona_5);
var lyr_granitsa_raiona_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_granitsa_raiona_5, 
                style: style_granitsa_raiona_5,
                popuplayertitle: 'granitsa_raiona',
                interactive: true,
                title: '<img src="styles/legend/granitsa_raiona_5.png" /> granitsa_raiona'
            });
var format_gos_granisi_6 = new ol.format.GeoJSON();
var features_gos_granisi_6 = format_gos_granisi_6.readFeatures(json_gos_granisi_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gos_granisi_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gos_granisi_6.addFeatures(features_gos_granisi_6);
var lyr_gos_granisi_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gos_granisi_6, 
                style: style_gos_granisi_6,
                popuplayertitle: 'gos_granisi',
                interactive: true,
                title: '<img src="styles/legend/gos_granisi_6.png" /> gos_granisi'
            });

lyr_selhoz_kultury_0.setVisible(true);lyr_adm_1.setVisible(true);lyr_nas_punkty_2.setVisible(true);lyr_reki_3.setVisible(true);lyr_sel_okruga_4.setVisible(true);lyr_granitsa_raiona_5.setVisible(true);lyr_gos_granisi_6.setVisible(true);
var layersList = [lyr_selhoz_kultury_0,lyr_adm_1,lyr_nas_punkty_2,lyr_reki_3,lyr_sel_okruga_4,lyr_granitsa_raiona_5,lyr_gos_granisi_6];
lyr_selhoz_kultury_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'CADNUMBER': 'CADNUMBER', 'AREA_HA': 'Area', 'CULTURE': 'Culture', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Destrict': 'Destrict', 'adm_center': 'adm_center', 'ndvi_20260': 'ndvi_20260', 'ndvi_20261': 'ndvi_20261', 'ndvi_20262': 'ndvi_20262', 'ndvi_0428': 'NDVI (28.04)', 'ndvi_0505': 'NDVI (05.05)', 'ndvi_0513': 'NDVI (13.05)', 'ndvi_0530': 'NDVI (30.05)', 'ndvi_0602': 'NDVI (02.06)', 'ndvi_0607': 'NDVI (07.06)', 'ndvi_0704': 'NDVI (04.07)', 'srs_test': 'srs_test', });
lyr_adm_1.set('fieldAliases', {'Id': 'Id', 'Назва': 'Назва', });
lyr_nas_punkty_2.set('fieldAliases', {'name': 'name', 'auxiliary_storage_labeling_positionx': 'auxiliary_storage_labeling_positionx', 'auxiliary_storage_labeling_positiony': 'auxiliary_storage_labeling_positiony', 'auxiliary_storage_labeling_lineanchorpercent': 'auxiliary_storage_labeling_lineanchorpercent', 'auxiliary_storage_labeling_lineanchorclipping': 'auxiliary_storage_labeling_lineanchorclipping', 'auxiliary_storage_labeling_lineanchortype': 'auxiliary_storage_labeling_lineanchortype', 'auxiliary_storage_labeling_lineanchortextpoint': 'auxiliary_storage_labeling_lineanchortextpoint', });
lyr_reki_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'name': 'name', 'name_ru': 'name_ru', 'waterway': 'waterway', 'Shape_Leng': 'Shape_Leng', });
lyr_sel_okruga_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'LEFT_FID': 'LEFT_FID', 'RIGHT_FID': 'RIGHT_FID', 'Shape_Leng': 'Shape_Leng', });
lyr_granitsa_raiona_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'LEFT_FID': 'LEFT_FID', 'RIGHT_FID': 'RIGHT_FID', 'Shape_Leng': 'Shape_Leng', });
lyr_gos_granisi_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'LEFT_FID': 'LEFT_FID', 'RIGHT_FID': 'RIGHT_FID', 'Shape_Leng': 'Shape_Leng', });
lyr_selhoz_kultury_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'CADNUMBER': 'TextEdit', 'AREA_HA': 'TextEdit', 'CULTURE': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Destrict': 'TextEdit', 'adm_center': 'TextEdit', 'ndvi_20260': 'TextEdit', 'ndvi_20261': 'TextEdit', 'ndvi_20262': 'TextEdit', 'ndvi_0428': 'TextEdit', 'ndvi_0505': 'TextEdit', 'ndvi_0513': 'TextEdit', 'ndvi_0530': 'TextEdit', 'ndvi_0602': 'TextEdit', 'ndvi_0607': 'TextEdit', 'ndvi_0704': 'TextEdit', 'srs_test': 'TextEdit', });
lyr_adm_1.set('fieldImages', {'Id': 'Range', 'Назва': 'TextEdit', });
lyr_nas_punkty_2.set('fieldImages', {'name': 'TextEdit', 'auxiliary_storage_labeling_positionx': 'Hidden', 'auxiliary_storage_labeling_positiony': 'Hidden', 'auxiliary_storage_labeling_lineanchorpercent': '', 'auxiliary_storage_labeling_lineanchorclipping': '', 'auxiliary_storage_labeling_lineanchortype': '', 'auxiliary_storage_labeling_lineanchortextpoint': '', });
lyr_reki_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'name': 'TextEdit', 'name_ru': 'TextEdit', 'waterway': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_sel_okruga_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'LEFT_FID': 'TextEdit', 'RIGHT_FID': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_granitsa_raiona_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'LEFT_FID': 'TextEdit', 'RIGHT_FID': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_gos_granisi_6.set('fieldImages', {'OBJECTID': 'TextEdit', 'LEFT_FID': 'TextEdit', 'RIGHT_FID': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_selhoz_kultury_0.set('fieldLabels', {'OBJECTID': 'hidden field', 'CADNUMBER': 'inline label - always visible', 'AREA_HA': 'inline label - always visible', 'CULTURE': 'inline label - always visible', 'Shape_Leng': 'hidden field', 'Shape_Area': 'hidden field', 'Destrict': 'hidden field', 'adm_center': 'hidden field', 'ndvi_20260': 'hidden field', 'ndvi_20261': 'hidden field', 'ndvi_20262': 'hidden field', 'ndvi_0428': 'inline label - always visible', 'ndvi_0505': 'inline label - always visible', 'ndvi_0513': 'inline label - always visible', 'ndvi_0530': 'inline label - always visible', 'ndvi_0602': 'inline label - always visible', 'ndvi_0607': 'inline label - always visible', 'ndvi_0704': 'inline label - always visible', 'srs_test': 'no label', });
lyr_adm_1.set('fieldLabels', {'Id': 'no label', 'Назва': 'inline label - visible with data', });
lyr_nas_punkty_2.set('fieldLabels', {'name': 'inline label - always visible', 'auxiliary_storage_labeling_lineanchorpercent': 'no label', 'auxiliary_storage_labeling_lineanchorclipping': 'no label', 'auxiliary_storage_labeling_lineanchortype': 'no label', 'auxiliary_storage_labeling_lineanchortextpoint': 'no label', });
lyr_reki_3.set('fieldLabels', {'OBJECTID': 'no label', 'name': 'no label', 'name_ru': 'no label', 'waterway': 'no label', 'Shape_Leng': 'no label', });
lyr_sel_okruga_4.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'LEFT_FID': 'no label', 'RIGHT_FID': 'no label', 'Shape_Leng': 'no label', });
lyr_granitsa_raiona_5.set('fieldLabels', {'OBJECTID': 'no label', 'LEFT_FID': 'no label', 'RIGHT_FID': 'no label', 'Shape_Leng': 'no label', });
lyr_gos_granisi_6.set('fieldLabels', {'OBJECTID': 'no label', 'LEFT_FID': 'no label', 'RIGHT_FID': 'no label', 'Shape_Leng': 'no label', });
lyr_gos_granisi_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});