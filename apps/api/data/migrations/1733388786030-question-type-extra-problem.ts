import { MigrationInterface, QueryRunner } from 'typeorm'

export class QuestionTypeExtraProblem1733295328307 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE IF EXISTS "public"."question_extra_problem";
      CREATE TABLE "public"."question_extra_problem" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "internal_name" varchar COLLATE "pg_catalog"."default" NOT NULL,
        "template__en" varchar COLLATE "pg_catalog"."default" NOT NULL,
        "template__nl" varchar COLLATE "pg_catalog"."default" NOT NULL,
        "template__de" varchar COLLATE "pg_catalog"."default" NOT NULL,
        "created_at" timestamp(6) NOT NULL DEFAULT now(),
        "updated_at" timestamp(6) NOT NULL DEFAULT now()
      )
    `)

    await queryRunner.query(`
      INSERT INTO "public"."question_extra_problem" VALUES 
        ('29439afe-682e-4d3f-b095-425a3bfc2f0c', 'Burned-in screen', 'We''ve noticed screen burn-in on your device, which appears as faint lingering images or uneven coloring on the display. As this condition requires screen replacement, we need to adjust the trade-in value accordingly.', 'We hebben geconstateerd dat het scherm van je apparaat is ingebrand, wat zich uit in vage, slepende beelden of ongelijkmatige kleuren op het scherm. Omdat dit betekent dat het scherm moet worden vervangen, moeten we de inruilwaarde dienovereenkomstig aanpassen.', 'Wir haben bei Ihrem Gerät ein Einbrennen des Bildschirms festgestellt, das sich in Form von schwachen, verweilenden Bildern oder ungleichmäßiger Farbgebung auf dem Display zeigt. Da dieser Zustand einen Austausch des Bildschirms erfordert, müssen wir den Eintauschwert entsprechend anpassen.', '2024-11-28 16:24:46.027659', '2024-11-28 16:24:46.027659'),
        ('2d81ea09-6636-4070-8e0f-aab8d938c668', 'Screen- minor scratches (B grade)', 'We noticed a few light scratches on the screen that are visible under bright light.', 'We zagen een paar lichte krassen op het scherm die zichtbaar zijn onder fel licht.', 'Wir haben ein paar leichte Kratzer auf dem Bildschirm festgestellt, die bei hellem Licht sichtbar sind.', '2024-11-19 11:06:56.807198', '2024-11-28 16:29:39.277167'),
        ('3e8e5944-192b-427a-ab12-c68c57606095', 'Screen- deep scratches (C- grade)', 'We found severe scratches on the screen, many of which are deep and can be felt with the nail.', 'We hebben ernstige krassen op het scherm gevonden, waarvan vele diep zijn en met de nagel kunnen worden gevoeld.', 'Wir haben schwere Kratzer auf dem Bildschirm gefunden, von denen viele tief sind und mit dem Nagel ertastet werden können.', '2024-11-28 15:59:33.685963', '2024-11-28 16:32:15.217585'),
        ('dfd1052d-b35e-4e9a-9a96-189d0d4f9478', 'Frame- minor user marks (B grade)', 'We noticed the frame has light surface scratches and subtle marks from use.', 'We hebben gemerkt dat het frame lichte oppervlaktekrasjes en subtiele gebruikssporen heeft.', 'Wir haben festgestellt, dass der Rahmen leichte Oberflächenkratzer und subtile Gebrauchsspuren aufweist.', '2024-11-28 16:11:19.876169', '2024-11-28 16:35:22.888798'),
        ('598a508b-66a9-436e-8317-e4f5e8f19811', 'Frame- medium user marks (C grade)', 'We noticed the frame shows obvious signs of wear with small dents and marks around the edges and corners.', 'We hebben gemerkt dat het frame duidelijke tekenen van slijtage vertoont met kleine deuken en vlekken rond de randen en hoeken.', 'Wir haben festgestellt, dass der Rahmen deutliche Gebrauchsspuren mit kleinen Dellen und Flecken an den Kanten und Ecken aufweist.', '2024-11-28 16:14:32.095329', '2024-11-28 16:36:41.687237'),
        ('883a2232-385e-4551-92d6-4b070f02f287', 'Frame- heavy user marks (C- grade)', 'The frame has multiple dents, deep scuffs, and worn edges. The corners show heavy impact marks.', 'Het frame heeft meerdere deuken, diepe slijtplekken en versleten randen. De hoeken vertonen zware stootplekken.', 'Der Rahmen hat mehrere Dellen, tiefe Schrammen und abgenutzte Kanten. Die Ecken weisen starke Stoßspuren auf.', '2024-11-28 16:15:48.106738', '2024-11-28 16:15:48.106738'),
        ('1bf14400-d551-4b42-b3fe-bf4e1df1d79d', 'Back- minor user marks (B grade)', 'We noticed the back has light surface scratches and subtle marks from use.', 'We hebben gemerkt dat de achterkant lichte oppervlaktekrasjes en subtiele gebruikssporen heeft.', 'Wir haben festgestellt, dass die Rückseite leichte Oberflächenkratzer und subtile Gebrauchsspuren aufweist.', '2024-11-28 16:16:55.816618', '2024-11-28 16:16:55.816618'),
        ('2cf8c092-deb4-4c2d-82fd-956232610ceb', 'Back- medium user marks (C grade)', 'We noticed multiple visible scratches and marks on the back panel.', 'We zagen meerdere zichtbare krassen en vlekken op het achterpaneel.', 'Wir haben mehrere sichtbare Kratzer und Flecken auf der Rückseite des Geräts festgestellt.', '2024-11-28 16:17:35.946396', '2024-11-28 16:17:35.946396'),
        ('1083520a-6808-4e32-9cb6-e7a677444428', 'Back- medium user heavy (C- grade)', 'The back panel shows significant signs of use with various scratches and worn areas.', 'Het achterpaneel vertoont aanzienlijke gebruikssporen met diverse krassen en versleten plekken.', 'Die Rückseite weist deutliche Gebrauchsspuren mit verschiedenen Kratzern und abgenutzten Stellen auf.', '2024-11-28 16:18:05.736886', '2024-11-28 16:18:05.736886'),
        ('c0cd5fb0-3a41-436c-8d79-738092bc9e4a', 'Screen- medium scratches (C grade)', 'We noticed visible scratches on the screen, some of which are deep and can be felt with the nail.', 'We zagen zichtbare krassen op het scherm, waarvan sommige diep zijn en met de nagel kunnen worden gevoeld.', 'Wir haben sichtbare Kratzer auf dem Bildschirm festgestellt, von denen einige tief sind und mit dem Nagel ertastet werden können.', '2024-11-28 15:58:51.198445', '2024-11-28 16:43:05.914121')
    `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
