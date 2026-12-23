const {
  OPCUAServer,
  Variant,
  DataType,
  VariantArrayType,
  StatusCodes,
  makeApplicationUrn,
  SessionContext,
  AttributeIds,
  coerceNodeId
} = require("node-opcua");
const os = require("os");

const server = new OPCUAServer({
  port: 4840,
  resourcePath: "/UA/MyLittleServer",
  // Tüm network interface'lerini dinle (0.0.0.0 = tüm IP adresleri)
  // Bu sayede hem hostname hem de IP adresi ile bağlanılabilir
  hostname: "0.0.0.0",
  buildInfo: {
    productName: "OPC UA Test Server",
    buildNumber: "1.0.0",
    buildDate: new Date()
  },
  serverInfo: {
    applicationUri: makeApplicationUrn("%FQDN%", "MyLittleServer"),
    productUri: "urn:OPC-UA-Test-Server"
  },
  // Anonymous bağlantılara izin ver (test için)
  allowAnonymous: true,
  // Server capabilities - endpoint'lerin düzgün oluşturulması için
  capabilitiesForMDNS: []
});

async function main() {
  await server.initialize();

  const addressSpace = server.engine.addressSpace;
  const namespace = addressSpace.getOwnNamespace();

  // Objects klasörüne erişim
  const objectsFolder = addressSpace.findNode("ObjectsFolder");

  console.log("OPC UA Server başlatılıyor...");
  console.log("Namespace index:", namespace.index);

  // ============================================
  // Boolean Nodes (20 örnek: 1001-1020)
  // ============================================
  console.log(`\nBoolean node'ları oluşturuluyor (ns=${namespace.index};i=1001-1020)...`);
  const booleanNames = [
    "motor_running", "alarm_status", "pump_active", "valve_open",
    "sensor_connected", "system_ready", "emergency_stop", "maintenance_mode",
    "heater_on", "cooler_on", "door_closed", "safety_interlock",
    "production_active", "quality_check_ok", "warning_active", "error_detected",
    "network_connected", "data_sync", "auto_mode", "manual_mode"
  ];
  
  for (let i = 0; i < 20; i++) {
    const variable = namespace.addVariable({
      organizedBy: objectsFolder,
      nodeId: coerceNodeId(`ns=${namespace.index};i=${1001 + i}`),
      browseName: booleanNames[i],
      dataType: DataType.Boolean,
      value: {
        get: () => new Variant({
          dataType: DataType.Boolean,
          value: Math.random() > 0.5
        })
      },
      minimumSamplingInterval: 1000
    });
  }

  // ============================================
  // SByte Nodes (20 örnek: 2001-2020)
  // ============================================
  console.log(`SByte node'ları oluşturuluyor (ns=${namespace.index};i=2001-2020)...`);
  const sbyteNames = [
    "temperature_offset", "error_code_sbyte", "status_byte_signed", "signal_level",
    "adjustment_value", "calibration_factor", "offset_correction", "gain_adjustment",
    "trim_value", "fine_tune", "coarse_tune", "micro_adjustment",
    "encoder_position", "angle_correction", "phase_shift", "balance_value",
    "bias_setting", "zero_offset", "span_adjustment", "reference_value"
  ];
  
  for (let i = 0; i < 20; i++) {
    namespace.addVariable({
      organizedBy: objectsFolder,
      nodeId: coerceNodeId(`ns=${namespace.index};i=${2001 + i}`),
      browseName: sbyteNames[i],
      dataType: DataType.SByte,
      value: {
        get: () => new Variant({
          dataType: DataType.SByte,
          value: Math.floor(Math.random() * 256) - 128 // -128 to 127
        })
      },
      minimumSamplingInterval: 1000
    });
  }

  // ============================================
  // Byte Nodes (20 örnek: 2021-2040)
  // ============================================
  console.log(`Byte node'ları oluşturuluyor (ns=${namespace.index};i=2021-2040)...`);
  const byteNames = [
    "status_byte", "error_code_byte", "state_value", "mode_indicator",
    "priority_level", "quality_code", "version_major", "version_minor",
    "sequence_number", "packet_counter", "header_byte", "flags_byte",
    "checksum", "protocol_version", "device_class", "category_code",
    "subsystem_id", "component_id", "attribute_mask", "control_byte"
  ];
  
  for (let i = 0; i < 20; i++) {
    namespace.addVariable({
      organizedBy: objectsFolder,
      nodeId: coerceNodeId(`ns=${namespace.index};i=${2021 + i}`),
      browseName: byteNames[i],
      dataType: DataType.Byte,
      value: {
        get: () => new Variant({
          dataType: DataType.Byte,
          value: Math.floor(Math.random() * 256) // 0 to 255
        })
      },
      minimumSamplingInterval: 1000
    });
  }

  // ============================================
  // Int16 Nodes (20 örnek: 3001-3020)
  // ============================================
  console.log(`Int16 node'ları oluşturuluyor (ns=${namespace.index};i=3001-3020)...`);
  const int16Names = [
    "temperature_int16", "pressure_int16", "flow_rate_int16", "speed_int16",
    "current_int16", "voltage_int16", "power_int16", "torque_int16",
    "position_int16", "velocity_int16", "acceleration_int16", "force_int16",
    "angle_int16", "distance_int16", "level_int16", "density_int16",
    "viscosity_int16", "conductivity_int16", "ph_level_int16", "turbidity_int16"
  ];
  
  for (let i = 0; i < 20; i++) {
    namespace.addVariable({
      organizedBy: objectsFolder,
      nodeId: coerceNodeId(`ns=${namespace.index};i=${3001 + i}`),
      browseName: int16Names[i],
      dataType: DataType.Int16,
      value: {
        get: () => new Variant({
          dataType: DataType.Int16,
          value: Math.floor(Math.random() * 65536) - 32768 // -32768 to 32767
        })
      },
      minimumSamplingInterval: 1000
    });
  }

  // ============================================
  // UInt16 Nodes (20 örnek: 3021-3040)
  // ============================================
  console.log(`UInt16 node'ları oluşturuluyor (ns=${namespace.index};i=3021-3040)...`);
  const uint16Names = [
    "humidity_uint16", "concentration_uint16", "count_uint16", "percentage_uint16",
    "frequency_uint16", "pulse_count_uint16", "revolutions_uint16", "cycles_uint16",
    "steps_uint16", "units_uint16", "parts_uint16", "items_uint16",
    "seconds_uint16", "minutes_uint16", "hours_uint16", "days_uint16",
    "rate_uint16", "throughput_uint16", "capacity_uint16", "utilization_uint16"
  ];
  
  for (let i = 0; i < 20; i++) {
    namespace.addVariable({
      organizedBy: objectsFolder,
      nodeId: coerceNodeId(`ns=${namespace.index};i=${3021 + i}`),
      browseName: uint16Names[i],
      dataType: DataType.UInt16,
      value: {
        get: () => new Variant({
          dataType: DataType.UInt16,
          value: Math.floor(Math.random() * 65536) // 0 to 65535
        })
      },
      minimumSamplingInterval: 1000
    });
  }

  // ============================================
  // Int32 Nodes (20 örnek: 4001-4020)
  // ============================================
  console.log(`Int32 node'ları oluşturuluyor (ns=${namespace.index};i=4001-4020)...`);
  const int32Names = [
    "energy_consumption_int32", "total_power_int32", "net_energy_int32", "production_count_int32",
    "defect_count_int32", "maintenance_hours_int32", "operating_time_int32", "idle_time_int32",
    "error_count_int32", "warning_count_int32", "transaction_count_int32", "message_count_int32",
    "data_size_int32", "buffer_usage_int32", "queue_length_int32", "thread_count_int32",
    "memory_usage_int32", "cpu_usage_int32", "disk_usage_int32", "network_usage_int32"
  ];
  
  for (let i = 0; i < 20; i++) {
    namespace.addVariable({
      organizedBy: objectsFolder,
      nodeId: coerceNodeId(`ns=${namespace.index};i=${4001 + i}`),
      browseName: int32Names[i],
      dataType: DataType.Int32,
      value: {
        get: () => new Variant({
          dataType: DataType.Int32,
          value: Math.floor(Math.random() * 10000) - 5000 // Örnek aralık
        })
      },
      minimumSamplingInterval: 1000
    });
  }

  // ============================================
  // UInt32 Nodes (20 örnek: 4021-4040)
  // ============================================
  console.log(`UInt32 node'ları oluşturuluyor (ns=${namespace.index};i=4021-4040)...`);
  const uint32Names = [
    "total_production_uint32", "total_count_uint32", "cumulative_energy_uint32", "uptime_uint32",
    "total_cycles_uint32", "total_transactions_uint32", "total_bytes_uint32", "total_packets_uint32",
    "sequence_counter_uint32", "timestamp_uint32", "serial_number_uint32", "device_id_uint32",
    "session_id_uint32", "request_id_uint32", "batch_number_uint32", "lot_number_uint32",
    "order_number_uint32", "invoice_number_uint32", "reference_number_uint32", "tracking_id_uint32"
  ];
  
  for (let i = 0; i < 20; i++) {
    namespace.addVariable({
      organizedBy: objectsFolder,
      nodeId: coerceNodeId(`ns=${namespace.index};i=${4021 + i}`),
      browseName: uint32Names[i],
      dataType: DataType.UInt32,
      value: {
        get: () => new Variant({
          dataType: DataType.UInt32,
          value: Math.floor(Math.random() * 1000000) // 0 to 4294967295
        })
      },
      minimumSamplingInterval: 1000
    });
  }

  // ============================================
  // Int64 Nodes (20 örnek: 5001-5020)
  // ============================================
  console.log(`Int64 node'ları oluşturuluyor (ns=${namespace.index};i=5001-5020)...`);
  const int64Names = [
    "large_counter_int64", "big_energy_int64", "massive_count_int64", "huge_transaction_int64",
    "extended_timestamp_int64", "large_identifier_int64", "big_offset_int64", "massive_delta_int64",
    "huge_difference_int64", "extended_range_int64", "large_measurement_int64", "big_calculation_int64",
    "massive_accumulator_int64", "huge_integrator_int64", "extended_integral_int64", "large_sum_int64",
    "big_total_int64", "massive_aggregate_int64", "huge_collection_int64", "extended_series_int64"
  ];
  
  for (let i = 0; i < 20; i++) {
    namespace.addVariable({
      organizedBy: objectsFolder,
      nodeId: coerceNodeId(`ns=${namespace.index};i=${5001 + i}`),
      browseName: int64Names[i],
      dataType: DataType.Int64,
      value: {
        get: () => {
          // Int64 için [low, high] array formatı
          // JavaScript'te 64-bit tam sayı desteği sınırlı, bu yüzden daha küçük değerler kullanıyoruz
          const value = Math.floor(Math.random() * 1000000);
          const low = value & 0xFFFFFFFF;
          const high = Math.floor(value / 0x100000000) & 0xFFFFFFFF;
          return new Variant({
            dataType: DataType.Int64,
            arrayType: VariantArrayType.Scalar,
            value: [low, high]
          });
        }
      },
      minimumSamplingInterval: 1000
    });
  }

  // ============================================
  // UInt64 Nodes (20 örnek: 5021-5040)
  // ============================================
  console.log(`UInt64 node'ları oluşturuluyor (ns=${namespace.index};i=5021-5040)...`);
  const uint64Names = [
    "large_counter_uint64", "big_production_uint64", "massive_total_uint64", "huge_accumulator_uint64",
    "extended_timestamp_uint64", "large_serial_uint64", "big_unique_id_uint64", "massive_hash_uint64",
    "huge_checksum_uint64", "extended_signature_uint64", "large_token_uint64", "big_nonce_uint64",
    "massive_random_uint64", "huge_entropy_uint64", "extended_seed_uint64", "large_index_uint64",
    "big_position_uint64", "massive_address_uint64", "huge_pointer_uint64", "extended_reference_uint64"
  ];
  
  for (let i = 0; i < 20; i++) {
    namespace.addVariable({
      organizedBy: objectsFolder,
      nodeId: coerceNodeId(`ns=${namespace.index};i=${5021 + i}`),
      browseName: uint64Names[i],
      dataType: DataType.UInt64,
      value: {
        get: () => {
          // UInt64 için [low, high] array formatı
          const value = Math.floor(Math.random() * 1000000);
          const low = value & 0xFFFFFFFF;
          const high = Math.floor(value / 0x100000000) & 0xFFFFFFFF;
          return new Variant({
            dataType: DataType.UInt64,
            arrayType: VariantArrayType.Scalar,
            value: [low, high]
          });
        }
      },
      minimumSamplingInterval: 1000
    });
  }

  // ============================================
  // Float Nodes (20 örnek: 6001-6020)
  // ============================================
  console.log(`Float node'ları oluşturuluyor (ns=${namespace.index};i=6001-6020)...`);
  const floatNames = [
    "pressure_float", "temperature_float", "flow_rate_float", "speed_float",
    "current_float", "voltage_float", "power_float", "torque_float",
    "position_float", "velocity_float", "acceleration_float", "force_float",
    "angle_float", "distance_float", "level_float", "density_float",
    "viscosity_float", "conductivity_float", "ph_level_float", "turbidity_float"
  ];
  
  for (let i = 0; i < 20; i++) {
    namespace.addVariable({
      organizedBy: objectsFolder,
      nodeId: coerceNodeId(`ns=${namespace.index};i=${6001 + i}`),
      browseName: floatNames[i],
      dataType: DataType.Float,
      value: {
        get: () => new Variant({
          dataType: DataType.Float,
          value: Math.random() * 100.0 // 0.0 to 100.0
        })
      },
      minimumSamplingInterval: 1000
    });
  }

  // ============================================
  // Double Nodes (20 örnek: 6021-6040)
  // ============================================
  console.log(`Double node'ları oluşturuluyor (ns=${namespace.index};i=6021-6040)...`);
  const doubleNames = [
    "precise_temperature_double", "high_precision_pressure_double", "accurate_flow_double", "exact_speed_double",
    "precise_current_double", "accurate_voltage_double", "exact_power_double", "precise_torque_double",
    "accurate_position_double", "exact_velocity_double", "precise_acceleration_double", "accurate_force_double",
    "exact_angle_double", "precise_distance_double", "accurate_level_double", "exact_density_double",
    "precise_viscosity_double", "accurate_conductivity_double", "exact_ph_double", "precise_turbidity_double"
  ];
  
  for (let i = 0; i < 20; i++) {
    namespace.addVariable({
      organizedBy: objectsFolder,
      nodeId: coerceNodeId(`ns=${namespace.index};i=${6021 + i}`),
      browseName: doubleNames[i],
      dataType: DataType.Double,
      value: {
        get: () => new Variant({
          dataType: DataType.Double,
          value: 123.456789012345 + Math.random() * 10 // Yüksek hassasiyetli değerler
        })
      },
      minimumSamplingInterval: 1000
    });
  }

  // ============================================
  // String Nodes (20 örnek: 7001-7020)
  // ============================================
  console.log(`String node'ları oluşturuluyor (ns=${namespace.index};i=7001-7020)...`);
  const stringNames = [
    "device_name_string", "status_message_string", "error_message_string", "warning_message_string",
    "operator_name_string", "batch_id_string", "lot_number_string", "order_id_string",
    "serial_number_string", "model_number_string", "firmware_version_string", "software_version_string",
    "location_string", "description_string", "notes_string", "comment_string",
    "tag_string", "label_string", "category_string", "type_string"
  ];
  
  const stringValues = [
    "Device-001", "System Ready", "No errors", "Normal operation",
    "Operator-123", "BATCH-2024-001", "LOT-456", "ORD-789",
    "SN-12345678", "Model-XYZ", "FW-1.2.3", "SW-2.0.1",
    "Factory Floor A", "Production Line", "Monitoring system", "Test equipment",
    "TAG-001", "LABEL-ABC", "Category-1", "Type-A"
  ];
  
  for (let i = 0; i < 20; i++) {
    namespace.addVariable({
      organizedBy: objectsFolder,
      nodeId: coerceNodeId(`ns=${namespace.index};i=${7001 + i}`),
      browseName: stringNames[i],
      dataType: DataType.String,
      value: {
        get: () => new Variant({
          dataType: DataType.String,
          value: stringValues[i] + ` [${new Date().toISOString()}]`
        })
      },
      minimumSamplingInterval: 1000
    });
  }

  // ============================================
  // DateTime Nodes (20 örnek: 8001-8020)
  // ============================================
  console.log(`DateTime node'ları oluşturuluyor (ns=${namespace.index};i=8001-8020)...`);
  const datetimeNames = [
    "last_maintenance_datetime", "production_start_datetime", "production_end_datetime", "last_calibration_datetime",
    "system_start_datetime", "last_backup_datetime", "last_update_datetime", "next_maintenance_datetime",
    "shift_start_datetime", "shift_end_datetime", "batch_start_datetime", "batch_end_datetime",
    "event_timestamp_datetime", "alarm_timestamp_datetime", "error_timestamp_datetime", "warning_timestamp_datetime",
    "data_collection_start_datetime", "data_collection_end_datetime", "sync_timestamp_datetime", "last_access_datetime"
  ];
  
  for (let i = 0; i < 20; i++) {
    namespace.addVariable({
      organizedBy: objectsFolder,
      nodeId: coerceNodeId(`ns=${namespace.index};i=${8001 + i}`),
      browseName: datetimeNames[i],
      dataType: DataType.DateTime,
      value: {
        get: () => new Variant({
          dataType: DataType.DateTime,
          value: new Date(Date.now() - Math.random() * 86400000 * 30) // Son 30 gün içinde rastgele
        })
      },
      minimumSamplingInterval: 1000
    });
  }

  // ============================================
  // Guid Nodes (20 örnek: 9001-9020)
  // ============================================
  console.log(`Guid node'ları oluşturuluyor (ns=${namespace.index};i=9001-9020)...`);
  const guidNames = [
    "device_id_guid", "session_id_guid", "transaction_id_guid", "batch_id_guid",
    "order_id_guid", "invoice_id_guid", "unique_id_guid", "reference_id_guid",
    "correlation_id_guid", "trace_id_guid", "request_id_guid", "response_id_guid",
    "message_id_guid", "event_id_guid", "alarm_id_guid", "error_id_guid",
    "warning_id_guid", "notification_id_guid", "subscription_id_guid", "connection_id_guid"
  ];
  
  // Guid oluşturma fonksiyonu
  function generateGuid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }
  
  for (let i = 0; i < 20; i++) {
    const guidValue = generateGuid();
    namespace.addVariable({
      organizedBy: objectsFolder,
      nodeId: coerceNodeId(`ns=${namespace.index};i=${9001 + i}`),
      browseName: guidNames[i],
      dataType: DataType.Guid,
      value: {
        get: () => new Variant({
          dataType: DataType.Guid,
          value: guidValue
        })
      },
      minimumSamplingInterval: 1000
    });
  }

  // ============================================
  // ByteString Nodes (20 örnek: 9021-9040)
  // ============================================
  console.log(`ByteString node'ları oluşturuluyor (ns=${namespace.index};i=9021-9040)...`);
  const bytestringNames = [
    "image_data_bytestring", "raw_data_bytestring", "binary_payload_bytestring", "encrypted_data_bytestring",
    "signature_bytestring", "hash_bytestring", "checksum_bytestring", "encoded_data_bytestring",
    "compressed_data_bytestring", "serialized_data_bytestring", "configuration_bytestring", "firmware_blob_bytestring",
    "certificate_bytestring", "key_material_bytestring", "nonce_bytestring", "token_bytestring",
    "session_data_bytestring", "cache_data_bytestring", "buffer_content_bytestring", "packet_data_bytestring"
  ];
  
  for (let i = 0; i < 20; i++) {
    // ByteString için rastgele byte array oluştur
    const byteArray = Buffer.alloc(16);
    for (let j = 0; j < 16; j++) {
      byteArray[j] = Math.floor(Math.random() * 256);
    }
    
    namespace.addVariable({
      organizedBy: objectsFolder,
      nodeId: coerceNodeId(`ns=${namespace.index};i=${9021 + i}`),
      browseName: bytestringNames[i],
      dataType: DataType.ByteString,
      value: {
        get: () => new Variant({
          dataType: DataType.ByteString,
          value: byteArray
        })
      },
      minimumSamplingInterval: 1000
    });
  }

  console.log("\n✅ Tüm node'lar başarıyla oluşturuldu!");
  console.log(`\n📊 Özet (Namespace: ${namespace.index}):`);
  console.log(`  - Boolean: 20 node (ns=${namespace.index};i=1001-1020)`);
  console.log(`  - SByte: 20 node (ns=${namespace.index};i=2001-2020)`);
  console.log(`  - Byte: 20 node (ns=${namespace.index};i=2021-2040)`);
  console.log(`  - Int16: 20 node (ns=${namespace.index};i=3001-3020)`);
  console.log(`  - UInt16: 20 node (ns=${namespace.index};i=3021-3040)`);
  console.log(`  - Int32: 20 node (ns=${namespace.index};i=4001-4020)`);
  console.log(`  - UInt32: 20 node (ns=${namespace.index};i=4021-4040)`);
  console.log(`  - Int64: 20 node (ns=${namespace.index};i=5001-5020)`);
  console.log(`  - UInt64: 20 node (ns=${namespace.index};i=5021-5040)`);
  console.log(`  - Float: 20 node (ns=${namespace.index};i=6001-6020)`);
  console.log(`  - Double: 20 node (ns=${namespace.index};i=6021-6040)`);
  console.log(`  - String: 20 node (ns=${namespace.index};i=7001-7020)`);
  console.log(`  - DateTime: 20 node (ns=${namespace.index};i=8001-8020)`);
  console.log(`  - Guid: 20 node (ns=${namespace.index};i=9001-9020)`);
  console.log(`  - ByteString: 20 node (ns=${namespace.index};i=9021-9040)`);
  console.log("\n🎯 Toplam: 300 node");
  console.log("\n🚀 Server başlatılıyor...");

  await server.start();
  
  const endpointUrl = server.getEndpointUrl();
  console.log("\n✅ OPC UA Server başarıyla başlatıldı!");
  console.log(`📍 Endpoint URL (hostname): ${endpointUrl}`);
  
  // IP adreslerini bul ve göster
  const networkInterfaces = os.networkInterfaces();
  const ipAddresses = [];
  for (const interfaceName in networkInterfaces) {
    const interfaces = networkInterfaces[interfaceName];
    for (const iface of interfaces) {
      // IPv4 adreslerini al ve loopback olmayanları göster
      if (iface.family === "IPv4" && !iface.internal) {
        ipAddresses.push(iface.address);
      }
    }
  }
  
  if (ipAddresses.length > 0) {
    console.log("\n🌐 IP Adresi ile Bağlantı URL'leri:");
    ipAddresses.forEach(ip => {
      const ipEndpointUrl = endpointUrl.replace(/opc\.tcp:\/\/[^:]+/, `opc.tcp://${ip}`);
      console.log(`   ${ipEndpointUrl}`);
    });
  }
  
  // Endpoint bilgilerini göster (mümkünse)
  try {
    // node-opcua'da endpoint bilgilerine erişim farklı olabilir
    if (server.engine && server.engine.endpoints) {
      const endpoints = server.engine.endpoints;
      console.log("\n📋 Mevcut Endpoint'ler:");
      endpoints.forEach((endpoint, index) => {
        console.log(`  ${index + 1}. ${endpoint.endpointUrl || endpointUrl}`);
        if (endpoint.securityPolicyUri) {
          console.log(`     Security Policy: ${endpoint.securityPolicyUri}`);
        }
        if (endpoint.securityMode !== undefined) {
          console.log(`     Security Mode: ${endpoint.securityMode}`);
        }
      });
    } else {
      // Endpoint bilgileri mevcut değilse genel bilgi ver
      console.log("\n📋 Endpoint Bilgileri:");
      console.log("   - Security Policy: None (destekleniyor)");
      console.log("   - Security Mode: None (destekleniyor)");
      console.log("   - User Identity: Anonymous (destekleniyor)");
    }
  } catch (err) {
    // Endpoint bilgileri alınamazsa genel bilgi göster
    console.log("\n📋 Endpoint Bilgileri:");
    console.log("   - Security Policy: None (destekleniyor)");
    console.log("   - Security Mode: None (destekleniyor)");
    console.log("   - User Identity: Anonymous (destekleniyor)");
  }
  
  console.log("\n💡 İstemci bağlantı hatası alıyorsanız:");
  console.log("   - Yukarıdaki IP adresi ile endpoint URL'lerinden birini kullanın");
  console.log("   - Security Policy: None seçin");
  console.log("   - Security Mode: None seçin");
  console.log("   - User Identity: Anonymous seçin");
  console.log("\nSunucuyu durdurmak için Ctrl+C tuşlarına basın.");
}

main().catch((err) => {
  console.error("❌ Hata:", err);
  process.exit(1);
});

