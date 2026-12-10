---
layout : default
pluginId : jeewatchdog
lang: de_DE
---
{% include init_vars %}

# Versionshinweise

### **1.11.2026 STABIL**
+ Die Beta-Version vom 20.10.2026 wurde in die stabile Version übernommen.

### 20.10.2026 BETA
+ Behebung eines kleinen Fehlers, der auftrat, wenn während des Skript-Umschreibens im Shelly ein „Kick“ ausgeführt wurde
+ Der Befehl „info ‚maintenance‘“ wird in „maintenance(physique)“ umbenannt.
+ Erstellen einer virtuellen Wartungstaste im Shelly
+ Überblick über den Konfigurations-/Dekonfigurationscode von Shelly

### 01.10.2026 bis BETA
+ Behebung eines Fehlers, der die Erstellung eines Geräts verhinderte

### 01.10.2026 BETA
+ Überarbeitung des Konfigurationscodes für Shelly
  + Wir wechseln von einer *groben* Methode, bei der alles neu definiert wurde, zu einer *feinfühligen* Methode, bei der nur das neu definiert wird, was geändert werden muss.
+ Der Shelly wird nach jeder Sicherung der Jeedom-Ausstattung automatisch (neu) konfiguriert.
+ Die Schaltfläche <**Switch konfigurieren**> wird in <**Switch-Konfiguration erzwingen**> umbenannt. Die Farbe wechselt von Grün zu Orange.
+ Der Cron-Job für den Kick wird über eqLogic aktiviert/deaktiviert.
+ Das Shelly-Gerät wird vor dem Löschen eines Geräts automatisch dekonfiguriert

### **21.09.2026 STABIL**
+ Die Beta-Version vom 17.09.2026 wurde in die stabile Version übernommen.

### 17.09.2026 BETA
+ Auf der Konfigurationsseite des Geräts wurde eine Schaltfläche hinzugefügt, mit der sich ein neuer Tab auf der Shelly-Verwaltungsseite öffnen lässt.
+ **Experimentell:** Unterstützung für den *Shelly Power Strip* hinzugefügt.

### 15.09.2026 BETA
+ Erste Version.
