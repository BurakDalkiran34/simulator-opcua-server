# OPC UA South (`opcua-south.py`) — UI Node Mapping Dokümantasyonu

Bu doküman, `opcua-south.py` içindeki `map` konfigürasyonunun **UI üzerinden nasıl girileceğini** tanımlar. Amaç: kullanıcı UI'da tag tanımlarken **hangi alanların hangi veri tiplerinde geçerli olduğunu** netleştirmek ve OPC UA test server projesi geliştirmek için gerekli bilgileri sağlamak.

> **Not:** OPC UA (Open Platform Communications Unified Architecture), endüstriyel otomasyon sistemlerinde cihazlar ve yazılımlar arasında güvenli ve platformdan bağımsız veri alışverişini sağlayan bir iletişim protokolüdür. Modbus'tan farklı olarak, OPC UA'da register grupları yoktur; bunun yerine **Node ID**'ler kullanılır.

---

## OPC UA Temel Kavramları

### Node ID (Düğüm Tanımlayıcısı)

OPC UA'da her veri noktası bir **Node ID** ile tanımlanır. Node ID, sunucunun adres alanında (address space) benzersiz bir tanımlayıcıdır.

**Node ID Formatları:**

1. **Numeric (Sayısal)**: `ns=2;i=1001`
   - `ns`: Namespace index (namespace dizini)
   - `i`: Numeric identifier (sayısal tanımlayıcı)
   - **Örnek**: `ns=0;i=2253` (OPC Foundation standart namespace'inde bir node)

2. **String (Metin)**: `ns=2;s="Device1/Temperature"`
   - `ns`: Namespace index
   - `s`: String identifier (metin tanımlayıcı)
   - **Örnek**: `ns=2;s="MyDevice/Temperature"`

3. **GUID**: `ns=2;g=550e8400-e29b-41d4-a716-446655440000`
   - `ns`: Namespace index
   - `g`: GUID identifier
   - **Örnek**: `ns=2;g=550e8400-e29b-41d4-a716-446655440000`

4. **ByteString**: `ns=2;b=base64_encoded_bytes`
   - `ns`: Namespace index
   - `b`: ByteString identifier (nadiren kullanılır)

**Namespace (Ad Alanı) Açıklaması:**
- `ns=0`: OPC Foundation'ın standart namespace'i (built-in node'lar için)
- `ns=1`: Sunucu namespace'i (genelde sunucu bilgileri için)
- `ns=2` ve üzeri: Kullanıcı tanımlı namespace'ler (test server'da bu namespace'lerde node'lar oluşturulur)

---

## Map Yapısı

`map` konfigürasyonu, kökte `nodes` anahtarı içerir. Her node, **Node ID** (string key) → **tag tanımı** (JSON object) şeklinde tanımlanır.

**Temel Yapı:**
```json
{
  "nodes": {
    "ns=2;i=1001": { "name": "temperature" },
    "ns=2;i=1002": { "name": "pressure" }
  }
}
```

> **Önemli Not:** OPC UA'da `type` alanı **kullanılmaz**. OPC UA sunucusu, node okunduğunda veri tipini (`dataType`) otomatik olarak döndürür. Plugin bu bilgiyi kullanarak değeri parse eder. Bu nedenle konfigürasyonda sadece `name` alanı yeterlidir.

---

## UI Alanları → JSON Alanları (Tag Bazında)

Aşağıdaki tabloda UI'da sunulabilecek alanlar ve `map` JSON'undaki karşılıkları verilmiştir.

| UI Alanı | JSON Anahtarı | Tip | Zorunlu | Kural / Davranış |
|---|---|:---:|:---:|---|
| Tag Adı | `name` | string | **Evet** | Fledge `readings` içine yazılacak alan adı. Her tag için benzersiz olmalıdır. |
| Node ID | (üst seviye key) örn `"ns=2;i=1001"` | string | **Evet** | OPC UA sunucusundaki node'un benzersiz tanımlayıcısı. Format: `ns=<namespace>;<type>=<identifier>` |
| Namespace Index | (Node ID içinde) `ns=2` | int (0-65535) | **Evet** | Node'un hangi namespace'de olduğunu belirtir. UI'da ayrı alan olarak gösterilebilir. |
| Identifier Type | (Node ID içinde) `i`, `s`, `g`, `b` | seçim | **Evet** | Node ID tipi: `i`=numeric, `s`=string, `g`=guid, `b`=bytestring |
| Identifier Value | (Node ID içinde) `1001`, `"Temperature"`, vb. | string/int | **Evet** | Identifier tipine göre değer girilir |

> **Not:** OPC UA'da veri tipi (`type`) alanı **kullanılmaz**. OPC UA sunucusu node okunduğunda veri tipini otomatik olarak döndürür. Plugin bu bilgiyi kullanarak değeri parse eder.

---

## Desteklenen Veri Tipleri (Tam Liste)

OPC UA'da desteklenen temel veri tipleri. **Önemli:** Bu veri tipleri OPC UA sunucusundan otomatik olarak döndürülür. Konfigürasyonda belirtilmesine gerek yoktur.

> **OPC UA DataType Enum Değerleri (Referans):**
> - `1` = Boolean
> - `2` = SByte
> - `3` = Byte
> - `4` = Int16
> - `5` = UInt16
> - `6` = Int32
> - `7` = UInt32
> - `8` = Int64
> - `9` = UInt64
> - `10` = Float
> - `11` = Double
> - `12` = String
> - `13` = DateTime
> - `14` = Guid
> - `15` = ByteString
> - `16` = XmlElement
> - `17` = NodeId
> - `18` = ExpandedNodeId
> - `19` = StatusCode
> - `20` = QualifiedName
> - `21` = LocalizedText
> - `22` = ExtensionObject
> - `23` = DataValue
> - `24` = Variant
> - `25` = DiagnosticInfo

### Boolean (Mantıksal)
- **Açıklama**: `true` veya `false` değerlerini temsil eder
- **Kullanım**: Açık/kapalı durumları, alarm durumları için
- **Örnek**: Motor çalışıyor mu? (`true`/`false`)

### Numeric Integer Types (Tamsayı Tipleri)

- **`SByte`**: 8-bit işaretli tamsayı (-128 ile 127 arası)
- **`Byte`**: 8-bit işaretsiz tamsayı (0 ile 255 arası)
- **`Int16`**: 16-bit işaretli tamsayı (-32,768 ile 32,767 arası)
- **`UInt16`**: 16-bit işaretsiz tamsayı (0 ile 65,535 arası)
- **`Int32`**: 32-bit işaretli tamsayı (-2,147,483,648 ile 2,147,483,647 arası)
- **`UInt32`**: 32-bit işaretsiz tamsayı (0 ile 4,294,967,295 arası)
- **`Int64`**: 64-bit işaretli tamsayı (çok büyük sayılar için)
- **`UInt64`**: 64-bit işaretsiz tamsayı (çok büyük pozitif sayılar için)

### Floating Point Types (Ondalıklı Sayı Tipleri)

- **`Float`**: 32-bit kayan noktalı sayı (IEEE 754 single precision)
  - **Açıklama**: Yaklaşık 7 ondalık basamak hassasiyetinde
  - **Kullanım**: Çoğu sensör verisi için yeterlidir (sıcaklık, basınç, vb.)
- **`Double`**: 64-bit kayan noktalı sayı (IEEE 754 double precision)
  - **Açıklama**: Yaklaşık 15-17 ondalık basamak hassasiyetinde
  - **Kullanım**: Yüksek hassasiyet gereken ölçümler için

### String Types (Metin Tipleri)

- **`String`**: Unicode karakter dizisi
  - **Açıklama**: UTF-8 encoding ile metin verileri
  - **Kullanım**: Cihaz adları, durum mesajları, açıklamalar için

### Special Types (Özel Tipler)

- **`DateTime`**: Tarih ve saat bilgisi
  - **Format**: ISO 8601 formatında (örn: `2025-12-19T08:40:24.123Z`)
  - **Kullanım**: Olay zamanları, bakım tarihleri için
- **`Guid`**: Global benzersiz tanımlayıcı (128-bit)
  - **Format**: `550e8400-e29b-41d4-a716-446655440000`
  - **Kullanım**: Benzersiz kimlikler için
- **`ByteString`**: İkili veri dizisi
  - **Açıklama**: Ham byte verileri
  - **Kullanım**: Görüntü verileri, özel protokol verileri için

---

## Veri Tipine Göre UI Parametre Matrisi

Bu tablo, OPC UA test server projesinde hangi veri tiplerinin hangi Node ID formatlarıyla kullanılabileceğini gösterir. **UI'da veri tipi seçimi yapılmaz** - OPC UA sunucusu otomatik olarak veri tipini döndürür.

| Veri Tipi | Node ID Format Önerisi | UI'da Ek Alanlar | Not |
|---|---|---|---|
| `Boolean` | `ns=2;i=1001` veya `ns=2;s="MotorStatus"` | — | Açık/kapalı durumlar için. Plugin Boolean değerleri 0/1'e çevirebilir. |
| `SByte` | `ns=2;i=2001` | — | Küçük işaretli değerler (-128..127) |
| `Byte` | `ns=2;i=2002` | — | Küçük işaretsiz değerler (0..255) |
| `Int16` | `ns=2;i=3001` | — | Orta büyüklükte işaretli değerler |
| `UInt16` | `ns=2;i=3002` | — | Orta büyüklükte işaretsiz değerler |
| `Int32` | `ns=2;i=4001` | — | Büyük işaretli değerler (çoğu uygulama için yeterli) |
| `UInt32` | `ns=2;i=4002` | — | Büyük işaretsiz değerler (sayaçlar için) |
| `Int64` | `ns=2;i=5001` | — | Çok büyük işaretli değerler |
| `UInt64` | `ns=2;i=5002` | — | Çok büyük işaretsiz değerler |
| `Float` | `ns=2;i=6001` | — | Standart hassasiyetli ondalıklı sayılar |
| `Double` | `ns=2;i=6002` | — | Yüksek hassasiyetli ondalıklı sayılar |
| `String` | `ns=2;s="DeviceName"` veya `ns=2;i=7001` | — | Metin verileri |
| `DateTime` | `ns=2;i=8001` | — | Tarih/saat bilgileri |
| `Guid` | `ns=2;g=<guid>` | — | Benzersiz tanımlayıcılar |
| `ByteString` | `ns=2;b=<base64>` | — | İkili veri dizileri |

**Not:** 
- OPC UA'da Modbus'taki gibi `byte_order`, `word_order`, `bit` gibi ek parametreler **yoktur**. OPC UA protokolü bu dönüşümleri otomatik olarak yönetir.
- **Veri tipi konfigürasyonda belirtilmez** - OPC UA sunucusu node okunduğunda veri tipini otomatik olarak döndürür.

---

## UI Davranış Kuralları (Göster/Gizle/Disable)

### 1) Node ID Formatına Göre

- **Identifier Type = `i` (Numeric)**
  - **Göster**: `name`, `namespace_index`, `identifier_type`, `identifier_value` (sayı olarak)
  - **Örnek**: Namespace: `2`, Type: `i`, Value: `1001` → Node ID: `ns=2;i=1001`

- **Identifier Type = `s` (String)**
  - **Göster**: `name`, `namespace_index`, `identifier_type`, `identifier_value` (metin olarak)
  - **Örnek**: Namespace: `2`, Type: `s`, Value: `"Temperature"` → Node ID: `ns=2;s="Temperature"`

- **Identifier Type = `g` (GUID)**
  - **Göster**: `name`, `namespace_index`, `identifier_type`, `identifier_value` (GUID formatında)
  - **Örnek**: Namespace: `2`, Type: `g`, Value: `550e8400-e29b-41d4-a716-446655440000` → Node ID: `ns=2;g=550e8400-e29b-41d4-a716-446655440000`

- **Identifier Type = `b` (ByteString)**
  - **Göster**: `name`, `namespace_index`, `identifier_type`, `identifier_value` (base64 veya hex)
  - **Not**: ByteString formatı nadiren kullanılır, genelde numeric veya string tercih edilir

### 2) Veri Tipi Hakkında

- **Veri tipi UI'da gösterilmez**: OPC UA sunucusu node okunduğunda veri tipini otomatik olarak döndürür. Plugin bu bilgiyi kullanarak değeri parse eder.
- **Ek parametre yok**: OPC UA'da Modbus'taki gibi `byte_order`, `word_order`, `bit`, `count`, `encoding` gibi ek parametreler bulunmaz

### 3) Node ID Giriş Yöntemleri (UI Alternatifleri)

UI'da Node ID'yi iki şekilde girebilirsiniz:

**Yöntem A: Tek Alan (Manuel)**
- Kullanıcı Node ID'yi tam olarak girer: `ns=2;i=1001`
- UI doğrulama yapar (format kontrolü)

**Yöntem B: Bileşen Bazlı (Önerilen)**
- Namespace Index: `2` (dropdown veya input)
- Identifier Type: `i` / `s` / `g` / `b` (dropdown)
- Identifier Value: `1001` veya `"Temperature"` (tip'e göre input)
- UI otomatik olarak birleştirir: `ns=2;i=1001`

---

## Örnek `map` Konfigürasyonları

Aşağıda, OPC UA test server projesi için kullanılabilecek örnek konfigürasyonlar verilmiştir. Her veri tipi için en az bir örnek bulunmaktadır.

### Tüm Veri Tiplerinden Örnekler (Numeric Node ID'ler)

```json
{
  "nodes": {
    "ns=2;i=1001": {
      "name": "motor_running"
    },
    "ns=2;i=1002": {
      "name": "alarm_status"
    },
    "ns=2;i=2001": {
      "name": "error_code_sbyte"
    },
    "ns=2;i=2002": {
      "name": "status_byte"
    },
    "ns=2;i=3001": {
      "name": "temperature_int16"
    },
    "ns=2;i=3002": {
      "name": "humidity_uint16"
    },
    "ns=2;i=4001": {
      "name": "energy_consumption_int32"
    },
    "ns=2;i=4002": {
      "name": "total_production_uint32"
    },
    "ns=2;i=5001": {
      "name": "large_counter_int64"
    },
    "ns=2;i=5002": {
      "name": "large_counter_uint64"
    },
    "ns=2;i=6001": {
      "name": "pressure_float"
    },
    "ns=2;i=6002": {
      "name": "precise_temperature_double"
    },
    "ns=2;i=7001": {
      "name": "device_name_string"
    },
    "ns=2;i=7002": {
      "name": "status_message_string"
    },
    "ns=2;i=8001": {
      "name": "last_maintenance_datetime"
    },
    "ns=2;i=8002": {
      "name": "production_start_datetime"
    },
    "ns=2;g=550e8400-e29b-41d4-a716-446655440000": {
      "name": "device_id_guid"
    },
    "ns=2;i=9001": {
      "name": "image_data_bytestring"
    }
  }
}
```

> **Not:** Yukarıdaki örneklerde görüldüğü gibi, her node için sadece `name` alanı yeterlidir. Veri tipi OPC UA sunucusundan otomatik olarak döndürülür.

### String Node ID Örnekleri

```json
{
  "nodes": {
    "ns=2;s=\"Device1/Temperature\"": {
      "name": "device1_temperature"
    },
    "ns=2;s=\"Device1/Pressure\"": {
      "name": "device1_pressure"
    },
    "ns=2;s=\"Device1/Status\"": {
      "name": "device1_status"
    },
    "ns=2;s=\"Production/Line1/Counter\"": {
      "name": "production_line1_counter"
    },
    "ns=2;s=\"System/DeviceName\"": {
      "name": "system_device_name"
    }
  }
}
```

### Karışık Node ID Formatları

```json
{
  "nodes": {
    "ns=2;i=1001": {
      "name": "temperature_numeric"
    },
    "ns=2;s=\"Temperature\"": {
      "name": "temperature_string"
    },
    "ns=2;g=550e8400-e29b-41d4-a716-446655440000": {
      "name": "device_id"
    },
    "ns=3;i=2001": {
      "name": "custom_namespace_node"
    }
  }
}
```

---

## OPC UA Test Server Projesi İçin Öneriler

### 1. Namespace Yapısı

Test server'da şu namespace yapısı önerilir:

- **`ns=0`**: OPC Foundation standart node'ları (değiştirilmez)
- **`ns=1`**: Sunucu bilgileri (değiştirilmez)
- **`ns=2`**: Test verileri için ana namespace (kullanıcı node'ları burada)
- **`ns=3`**: İsteğe bağlı ek namespace'ler

### 2. Node ID Numaralandırma Önerisi

Test server'da node'ları organize etmek için şu numaralandırma önerilir:

- **1000-1999**: Boolean node'lar
- **2000-2999**: Byte/SByte node'lar
- **3000-3999**: Int16/UInt16 node'lar
- **4000-4999**: Int32/UInt32 node'lar
- **5000-5999**: Int64/UInt64 node'lar
- **6000-6999**: Float/Double node'lar
- **7000-7999**: String node'lar
- **8000-8999**: DateTime node'lar
- **9000-9999**: Guid/ByteString ve diğer özel tipler

### 3. Test Verileri Önerileri

Her veri tipi için gerçekçi test değerleri:

- **Boolean**: `true` / `false` (periyodik olarak değişebilir)
- **Int16**: `-100` ile `100` arası değerler (sıcaklık simülasyonu)
- **UInt16**: `0` ile `100` arası değerler (nem, yüzde değerler)
- **Int32**: `-1000` ile `10000` arası değerler (enerji tüketimi)
- **UInt32**: `0` ile `1000000` arası değerler (üretim sayacı)
- **Float**: `0.0` ile `100.0` arası değerler (basınç, sıcaklık)
- **Double**: Yüksek hassasiyetli değerler (örn: `123.456789012345`)
- **String**: Gerçekçi cihaz adları ve mesajlar
- **DateTime**: Mevcut zaman ± rastgele offset

### 4. Node Hiyerarşisi Önerisi

Test server'da node'ları hiyerarşik yapıda organize edebilirsiniz:

```
Objects/
  ├── Device1/
  │   ├── Temperature (ns=2;i=3001)
  │   ├── Pressure (ns=2;i=3002)
  │   └── Status (ns=2;i=1001)
  ├── Device2/
  │   ├── Temperature (ns=2;i=3003)
  │   └── Status (ns=2;i=1002)
  └── System/
      ├── DeviceName (ns=2;i=7001)
      └── LastMaintenance (ns=2;i=8001)
```

> **Not:** Yukarıdaki örnekte görüldüğü gibi, Node ID'ler veri tipi bilgisi içermez. Veri tipi OPC UA sunucusundan otomatik olarak döndürülür.

---

## OPC UA vs Modbus Karşılaştırması

| Özellik | Modbus | OPC UA |
|---|---|---|
| **Adresleme** | Register adresi (0, 1, 2...) | Node ID (`ns=2;i=1001`) |
| **Veri Grupları** | holding_registers, input_registers, coils, discrete_inputs | Tek bir adres alanı (address space) |
| **Veri Tipi Belirtme** | `type` alanı ile manuel belirtilir | OPC UA sunucusu otomatik olarak döndürür (`dataType`) |
| **Endianness** | `byte_order`, `word_order` parametreleri gerekli | Protokol seviyesinde otomatik yönetilir |
| **Bit Okuma** | `bit` parametresi ile register'den bit çıkarımı | Boolean node olarak ayrı tanımlanır |
| **String Okuma** | `count` veya `string_length` parametreleri gerekli | String node doğrudan okunur |
| **Güvenlik** | Temel (genelde şifreleme yok) | Gelişmiş (şifreleme, kimlik doğrulama, yetkilendirme) |
| **Platform** | Genelde TCP/IP üzerinden | Platform bağımsız (TCP/IP, HTTPS, vb.) |

---

## Ek Notlar

1. **Node ID Benzersizliği**: Aynı namespace içinde her Node ID benzersiz olmalıdır. UI'da bu kontrolü yapmalısınız.

2. **Veri Tipi Otomatik Tespit**: OPC UA sunucusu node okunduğunda veri tipini (`dataType`) otomatik olarak döndürür. Plugin bu bilgiyi kullanarak değeri parse eder. Konfigürasyonda `type` alanı belirtilmesine gerek yoktur.

3. **Namespace Index**: Namespace index'ler genelde 0-65535 arasındadır. Test server'da kullanıcı tanımlı namespace'ler genelde 2 ve üzeri numaralarla başlar.

4. **String Node ID'lerde Tırnak İşareti**: String Node ID'lerde tırnak işareti kullanılır: `ns=2;s="Temperature"`. JSON'da bu string escape edilmelidir: `"ns=2;s=\"Temperature\""`

5. **GUID Formatı**: GUID'ler standart UUID formatında olmalıdır: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx` (32 hex karakter, 4 tire ile ayrılmış)

6. **DateTime Formatı**: DateTime değerleri ISO 8601 formatında olmalıdır: `YYYY-MM-DDTHH:mm:ss.sssZ` (örn: `2025-12-19T08:40:24.123Z`)

---

## Test Senaryoları Önerileri

OPC UA test server projesi için şu test senaryoları önerilir:

1. **Temel Okuma Testleri**: Her veri tipi için node okuma testi
2. **Namespace Testleri**: Farklı namespace'lerdeki node'ları okuma
3. **Node ID Format Testleri**: Numeric, String, GUID formatlarını test etme
4. **Büyük Veri Setleri**: Çok sayıda node ile performans testi
5. **Hata Senaryoları**: Geçersiz Node ID, olmayan node, tip uyumsuzluğu testleri
6. **Güvenlik Testleri**: Kimlik doğrulama, şifreleme testleri
7. **Subscription Testleri**: Değer değişikliklerini dinleme (ileri seviye)

---

Bu dokümantasyon, OPC UA test server projesi geliştirmek ve UI'da tag konfigürasyonu yapmak için gerekli tüm bilgileri içermektedir.

