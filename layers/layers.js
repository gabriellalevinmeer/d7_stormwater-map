var wms_layers = [];


        var lyr_EsriStreets_0 = new ol.layer.Tile({
            'title': 'Esri Streets',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Currentsupervisordistricts122025_1 = new ol.format.GeoJSON();
var features_Currentsupervisordistricts122025_1 = format_Currentsupervisordistricts122025_1.readFeatures(json_Currentsupervisordistricts122025_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Currentsupervisordistricts122025_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Currentsupervisordistricts122025_1.addFeatures(features_Currentsupervisordistricts122025_1);
var lyr_Currentsupervisordistricts122025_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Currentsupervisordistricts122025_1, 
                style: style_Currentsupervisordistricts122025_1,
                popuplayertitle: 'Current supervisor districts (12/2025)',
                interactive: true,
    title: 'Current supervisor districts (12/2025)<br />\
    <img src="styles/legend/Currentsupervisordistricts122025_1_0.png" /> 1<br />\
    <img src="styles/legend/Currentsupervisordistricts122025_1_1.png" /> 10<br />\
    <img src="styles/legend/Currentsupervisordistricts122025_1_2.png" /> 11<br />\
    <img src="styles/legend/Currentsupervisordistricts122025_1_3.png" /> 2<br />\
    <img src="styles/legend/Currentsupervisordistricts122025_1_4.png" /> 3<br />\
    <img src="styles/legend/Currentsupervisordistricts122025_1_5.png" /> 4<br />\
    <img src="styles/legend/Currentsupervisordistricts122025_1_6.png" /> 5<br />\
    <img src="styles/legend/Currentsupervisordistricts122025_1_7.png" /> 6<br />\
    <img src="styles/legend/Currentsupervisordistricts122025_1_8.png" /> 7<br />\
    <img src="styles/legend/Currentsupervisordistricts122025_1_9.png" /> 8<br />\
    <img src="styles/legend/Currentsupervisordistricts122025_1_10.png" /> 9<br />\
    <img src="styles/legend/Currentsupervisordistricts122025_1_11.png" /> <br />' });
var format_d7_low_zones_2 = new ol.format.GeoJSON();
var features_d7_low_zones_2 = format_d7_low_zones_2.readFeatures(json_d7_low_zones_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_d7_low_zones_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_d7_low_zones_2.addFeatures(features_d7_low_zones_2);
var lyr_d7_low_zones_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_d7_low_zones_2, 
                style: style_d7_low_zones_2,
                popuplayertitle: 'd7_low_zones',
                interactive: true,
                title: '<img src="styles/legend/d7_low_zones_2.png" /> d7_low_zones'
            });
var format_d7_drainage_points_3 = new ol.format.GeoJSON();
var features_d7_drainage_points_3 = format_d7_drainage_points_3.readFeatures(json_d7_drainage_points_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_d7_drainage_points_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_d7_drainage_points_3.addFeatures(features_d7_drainage_points_3);
var lyr_d7_drainage_points_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_d7_drainage_points_3, 
                style: style_d7_drainage_points_3,
                popuplayertitle: 'd7_drainage_points',
                interactive: true,
                title: '<img src="styles/legend/d7_drainage_points_3.png" /> d7_drainage_points'
            });
var format_d7_gaps_webretained_fields_4 = new ol.format.GeoJSON();
var features_d7_gaps_webretained_fields_4 = format_d7_gaps_webretained_fields_4.readFeatures(json_d7_gaps_webretained_fields_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_d7_gaps_webretained_fields_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_d7_gaps_webretained_fields_4.addFeatures(features_d7_gaps_webretained_fields_4);
var lyr_d7_gaps_webretained_fields_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_d7_gaps_webretained_fields_4, 
                style: style_d7_gaps_webretained_fields_4,
                popuplayertitle: 'd7_gaps_web — retained_fields',
                interactive: true,
                title: '<img src="styles/legend/d7_gaps_webretained_fields_4.png" /> d7_gaps_web — retained_fields'
            });

lyr_EsriStreets_0.setVisible(true);lyr_Currentsupervisordistricts122025_1.setVisible(true);lyr_d7_low_zones_2.setVisible(true);lyr_d7_drainage_points_3.setVisible(true);lyr_d7_gaps_webretained_fields_4.setVisible(true);
var layersList = [lyr_EsriStreets_0,lyr_Currentsupervisordistricts122025_1,lyr_d7_low_zones_2,lyr_d7_drainage_points_3,lyr_d7_gaps_webretained_fields_4];
lyr_Currentsupervisordistricts122025_1.set('fieldAliases', {'sup_name': 'sup_name', 'sup_dist': 'sup_dist', 'sup_dist_n': 'sup_dist_n', 'sup_dist_2': 'sup_dist_2', 'sup_dist_p': 'sup_dist_p', 'date_data_': 'date_data_', 'time_data_': 'time_data_', 'date_dat_2': 'date_dat_2', 'time_dat_2': 'time_dat_2', });
lyr_d7_low_zones_2.set('fieldAliases', {'fid': 'fid', 'DN': 'DN', });
lyr_d7_drainage_points_3.set('fieldAliases', {'fid': 'fid', 'dpw_node_i': 'dpw_node_i', 'puc_maximo': 'puc_maximo', 'system_u_2': 'system_u_2', 'system_use': 'system_use', 'drain_type': 'drain_type', 'point_x': 'point_x', 'point_y': 'point_y', 'analysis_n': 'analysis_n', 'supervisor': 'supervisor', 'date_data_': 'date_data_', 'time_data_': 'time_data_', 'date_dat_2': 'date_dat_2', 'time_dat_2': 'time_dat_2', 'layer': 'layer', 'path': 'path', });
lyr_d7_gaps_webretained_fields_4.set('fieldAliases', {'fid': 'fid', 'building_count': 'building_count', 'gap_id': 'gap_id', 'acres': 'acres', 'bldg_per_acre': 'bldg_per_acre', 'notes': 'notes', });
lyr_Currentsupervisordistricts122025_1.set('fieldImages', {'sup_name': 'TextEdit', 'sup_dist': 'TextEdit', 'sup_dist_n': 'TextEdit', 'sup_dist_2': 'TextEdit', 'sup_dist_p': 'TextEdit', 'date_data_': 'DateTime', 'time_data_': 'TextEdit', 'date_dat_2': 'DateTime', 'time_dat_2': 'TextEdit', });
lyr_d7_low_zones_2.set('fieldImages', {'fid': 'TextEdit', 'DN': 'Range', });
lyr_d7_drainage_points_3.set('fieldImages', {'fid': '', 'dpw_node_i': '', 'puc_maximo': '', 'system_u_2': '', 'system_use': '', 'drain_type': '', 'point_x': '', 'point_y': '', 'analysis_n': '', 'supervisor': '', 'date_data_': '', 'time_data_': '', 'date_dat_2': '', 'time_dat_2': '', 'layer': '', 'path': '', });
lyr_d7_gaps_webretained_fields_4.set('fieldImages', {'fid': '', 'building_count': '', 'gap_id': '', 'acres': '', 'bldg_per_acre': '', 'notes': '', });
lyr_Currentsupervisordistricts122025_1.set('fieldLabels', {'sup_name': 'no label', 'sup_dist': 'no label', 'sup_dist_n': 'no label', 'sup_dist_2': 'no label', 'sup_dist_p': 'no label', 'date_data_': 'no label', 'time_data_': 'no label', 'date_dat_2': 'no label', 'time_dat_2': 'no label', });
lyr_d7_low_zones_2.set('fieldLabels', {'fid': 'no label', 'DN': 'no label', });
lyr_d7_drainage_points_3.set('fieldLabels', {'fid': 'no label', 'dpw_node_i': 'no label', 'puc_maximo': 'no label', 'system_u_2': 'no label', 'system_use': 'no label', 'drain_type': 'no label', 'point_x': 'no label', 'point_y': 'no label', 'analysis_n': 'no label', 'supervisor': 'no label', 'date_data_': 'no label', 'time_data_': 'no label', 'date_dat_2': 'no label', 'time_dat_2': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_d7_gaps_webretained_fields_4.set('fieldLabels', {'fid': 'hidden field', 'building_count': 'inline label - always visible', 'gap_id': 'inline label - always visible', 'acres': 'inline label - always visible', 'bldg_per_acre': 'inline label - always visible', 'notes': 'inline label - always visible', });
lyr_d7_gaps_webretained_fields_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});